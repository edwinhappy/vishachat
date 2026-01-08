// Socket.io event handler

import type { Server, Socket } from 'socket.io'
import type { ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData } from '../types/events.js'
import { matchMaker } from '../matchmaker/queue.js'
import { gameManager } from '../game/GameManager.js'

type AppSocket = Socket<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>
type AppServer = Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>

export function setupSocketHandlers(io: AppServer) {
    gameManager.setIO(io)

    // Broadcast online count periodically
    setInterval(() => {
        io.emit('online-count', { count: matchMaker.getOnlineCount() })
    }, 5000)

    io.on('connection', (socket: AppSocket) => {
        console.log(`✅ User connected: ${socket.id}`)

        // Register user
        matchMaker.addUser(socket.id)

        // Send initial online count
        socket.emit('online-count', { count: matchMaker.getOnlineCount() })

        // ===== MATCHMAKING EVENTS =====

        socket.on('join-queue', () => {
            console.log(`🔍 User ${socket.id} joining queue`)
            const { position, matched } = matchMaker.joinQueue(socket.id)

            if (matched) {
                console.log(`🎉 Match found: ${socket.id} <-> ${matched.socketId}`)
                // The user who just joined is the initiator (sends offer)
                // The matched user waits for the offer
                socket.emit('match-found', {
                    partnerId: matched.id,
                    isInitiator: true  // This user sends the offer
                })
                io.to(matched.socketId).emit('match-found', {
                    partnerId: matchMaker.getUser(socket.id)?.id || '',
                    isInitiator: false  // This user waits for offer
                })
            } else {
                socket.emit('queue-joined', { position })
                console.log(`⏳ User ${socket.id} in queue at position ${position}`)
            }
        })

        socket.on('leave-queue', () => {
            matchMaker.leaveQueue(socket.id)
            console.log(`🚪 User ${socket.id} left queue`)
        })

        // ===== WEBRTC SIGNALING =====

        socket.on('offer', ({ offer }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                console.log(`📤 Forwarding offer from ${socket.id} to ${partnerId}`)
                io.to(partnerId).emit('offer', { offer })
            }
        })

        socket.on('answer', ({ answer }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                console.log(`📤 Forwarding answer from ${socket.id} to ${partnerId}`)
                io.to(partnerId).emit('answer', { answer })
            }
        })

        socket.on('ice-candidate', ({ candidate }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                io.to(partnerId).emit('ice-candidate', { candidate })
            }
        })

        // ===== CHAT MESSAGING =====

        socket.on('chat-message', ({ message }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                io.to(partnerId).emit('chat-message', {
                    message,
                    timestamp: Date.now()
                })
            }
        })

        socket.on('typing', ({ isTyping }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                io.to(partnerId).emit('typing', { isTyping })
            }
        })

        // ===== GAME EVENTS =====

        socket.on('game-invite', ({ gameId }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                console.log(`🎮 Game invite: ${socket.id} invites partner to play ${gameId}`)
                io.to(partnerId).emit('game-invite', {
                    gameId,
                    from: matchMaker.getUser(socket.id)?.id || ''
                })
            }
        })

        socket.on('game-accept', ({ gameId }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                console.log(`✅ Game accepted: ${gameId}`)
                gameManager.createGame(socket.id, partnerId, gameId)
                // Notify inviter that game was accepted
                io.to(partnerId).emit('game-accepted', { gameId })
                // Start game for both
                socket.emit('game-start', { gameId })
                io.to(partnerId).emit('game-start', { gameId })
            }
        })

        socket.on('game-decline', ({ gameId }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                console.log(`❌ Game declined: ${gameId}`)
                io.to(partnerId).emit('game-declined', { gameId })
            }
        })

        socket.on('game-move', ({ gameId, move }) => {
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                if (gameId === 'tictactoe') {
                    gameManager.handleMove(socket.id, gameId, move, partnerId)
                } else {
                    io.to(partnerId).emit('game-move', { gameId, move })
                }
            }
        })

        socket.on('game-request-state', ({ gameId }) => {
            console.log(`📥 Server received state request from ${socket.id} for ${gameId}`)
            const partnerId = matchMaker.getPartner(socket.id)
            if (partnerId) {
                gameManager.requestState(socket.id, partnerId)
            } else {
                console.log(`⚠️ No partner found for ${socket.id} during state request`)
            }
        })

        // ===== CALL CONTROL =====


        socket.on('next', () => {
            console.log(`⏭️ User ${socket.id} skipping to next`)
            gameManager.handleDisconnect(socket.id)
            const oldPartnerId = matchMaker.unpair(socket.id)

            // Notify old partner
            if (oldPartnerId) {
                io.to(oldPartnerId).emit('peer-left')
            }

            // Join queue for next match
            const { position, matched } = matchMaker.joinQueue(socket.id)

            if (matched) {
                socket.emit('match-found', {
                    partnerId: matched.id,
                    isInitiator: true
                })
                io.to(matched.socketId).emit('match-found', {
                    partnerId: matchMaker.getUser(socket.id)?.id || '',
                    isInitiator: false
                })
            } else {
                socket.emit('queue-joined', { position })
            }
        })

        socket.on('end-call', () => {
            console.log(`📵 User ${socket.id} ending call`)
            gameManager.handleDisconnect(socket.id)
            const partnerId = matchMaker.unpair(socket.id)
            if (partnerId) {
                io.to(partnerId).emit('peer-left')
            }
        })

        // ===== DISCONNECT =====

        socket.on('disconnect', () => {
            console.log(`❌ User disconnected: ${socket.id}`)
            gameManager.handleDisconnect(socket.id)
            const partnerId = matchMaker.getPartner(socket.id)

            // Notify partner if any
            if (partnerId) {
                io.to(partnerId).emit('peer-left')
            }

            // Clean up
            matchMaker.removeUser(socket.id)
        })
    })
}
