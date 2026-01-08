// WebRTC and Socket.io client for Visha

import { io, Socket } from 'socket.io-client'

// Use same origin - Vite proxies /socket.io to backend
// This allows single ngrok URL for both frontend and backend
const SIGNALING_SERVER = window.location.origin

// ICE servers for WebRTC - need TURN for NAT traversal across internet
const ICE_SERVERS: RTCConfiguration = {
    iceServers: [
        // Google STUN servers
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        // Free public TURN servers from Open Relay Project
        {
            urls: 'turn:openrelay.metered.ca:80',
            username: 'openrelayproject',
            credential: 'openrelayproject',
        },
        {
            urls: 'turn:openrelay.metered.ca:443',
            username: 'openrelayproject',
            credential: 'openrelayproject',
        },
        {
            urls: 'turn:openrelay.metered.ca:443?transport=tcp',
            username: 'openrelayproject',
            credential: 'openrelayproject',
        },
    ],
    iceCandidatePoolSize: 10,
}

interface VideoCallState {
    socket: Socket | null
    peerConnection: RTCPeerConnection | null
    localStream: MediaStream | null
    remoteStream: MediaStream | null
    isConnected: boolean
    isInCall: boolean
    partnerId: string | null
}

// Global state
const state: VideoCallState = {
    socket: null,
    peerConnection: null,
    localStream: null,
    remoteStream: null,
    isConnected: false,
    isInCall: false,
    partnerId: null
}

// Event callbacks - using 'any' for flexibility with different event signatures
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type EventCallback = (...args: any[]) => void
const callbacks: Record<string, EventCallback[]> = {}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function emit(event: string, ...args: any[]) {
    callbacks[event]?.forEach(cb => cb(...args))
}

export function on(event: string, callback: EventCallback) {
    if (!callbacks[event]) callbacks[event] = []
    callbacks[event].push(callback)
}

export function off(event: string, callback?: EventCallback) {
    if (!callback) {
        delete callbacks[event]
    } else {
        callbacks[event] = callbacks[event]?.filter(cb => cb !== callback) || []
    }
}

// Initialize socket connection
export function initSocket(): Promise<void> {
    return new Promise((resolve, reject) => {
        if (state.socket?.connected) {
            resolve()
            return
        }

        state.socket = io(SIGNALING_SERVER, {
            transports: ['websocket', 'polling']
        })

        state.socket.on('connect', () => {
            console.log('✅ Connected to signaling server')
            state.isConnected = true
            emit('connected')
            resolve()
        })

        state.socket.on('connect_error', (err) => {
            console.error('❌ Connection error:', err)
            emit('error', 'Failed to connect to server')
            reject(err)
        })

        state.socket.on('disconnect', () => {
            console.log('❌ Disconnected from server')
            state.isConnected = false
            emit('disconnected')
        })

        // Matchmaking events
        state.socket.on('queue-joined', ({ position }) => {
            console.log(`🔍 In queue at position ${position}`)
            emit('queue-joined', position)
        })

        state.socket.on('match-found', ({ partnerId, isInitiator }) => {
            console.log(`🎉 Match found: ${partnerId}, isInitiator: ${isInitiator}`)
            state.partnerId = partnerId
            emit('match-found', partnerId)
            startCall(isInitiator) // Only initiator creates offer
        })

        // WebRTC signaling
        state.socket.on('offer', async ({ offer }) => {
            console.log('📥 Received offer')
            await handleOffer(offer)
        })

        state.socket.on('answer', async ({ answer }) => {
            console.log('📥 Received answer')
            await handleAnswer(answer)
        })

        state.socket.on('ice-candidate', async ({ candidate }) => {
            await handleIceCandidate(candidate)
        })

        // Chat events
        state.socket.on('chat-message', ({ message, timestamp }) => {
            emit('chat-message', message, timestamp)
        })

        state.socket.on('typing', ({ isTyping }) => {
            emit('typing', isTyping)
        })

        // Call events
        state.socket.on('peer-left', () => {
            console.log('👋 Peer left')
            cleanupCall()
            emit('peer-left')
        })

        state.socket.on('online-count', ({ count }) => {
            emit('online-count', count)
        })

        // Game events
        state.socket.on('game-invite', ({ gameId, from }) => {
            console.log(`🎮 Game invite received: ${gameId} from ${from}`)
            emit('game-invite', gameId, from)
        })

        state.socket.on('game-accepted', ({ gameId }) => {
            console.log(`✅ Game accepted: ${gameId}`)
            emit('game-accepted', gameId)
        })

        state.socket.on('game-declined', ({ gameId }) => {
            console.log(`❌ Game declined: ${gameId}`)
            emit('game-declined', gameId)
        })

        state.socket.on('game-start', ({ gameId }) => {
            console.log(`🎮 Game starting: ${gameId}`)
            emit('game-start', gameId)
        })

        state.socket.on('game-move', ({ gameId, move }) => {
            emit('game-move', gameId, move)
        })

        state.socket.on('game-state', (payload) => {
            console.log('📥 Webrtc received game-state', payload)
            emit('game-state', payload)
        })
    })
}

// Get user media (camera & mic)
export async function getLocalStream(): Promise<MediaStream> {
    if (state.localStream) {
        return state.localStream
    }

    try {
        state.localStream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: 'user'
            },
            audio: {
                echoCancellation: true,
                noiseSuppression: true
            }
        })
        emit('local-stream', state.localStream)
        return state.localStream
    } catch (err) {
        console.error('❌ Failed to get media:', err)
        emit('error', 'Camera/mic access denied')
        throw err
    }
}

// Stop local stream
export function stopLocalStream() {
    if (state.localStream) {
        state.localStream.getTracks().forEach(track => track.stop())
        state.localStream = null
    }
}

// Join matchmaking queue
export function joinQueue() {
    if (state.socket?.connected) {
        state.socket.emit('join-queue')
        emit('joining-queue')
    }
}

// Leave queue
export function leaveQueue() {
    if (state.socket?.connected) {
        state.socket.emit('leave-queue')
    }
}

// Skip to next match
export function nextMatch() {
    cleanupCall()
    if (state.socket?.connected) {
        state.socket.emit('next')
    }
}

// End call
export function endCall() {
    cleanupCall()
    if (state.socket?.connected) {
        state.socket.emit('end-call')
    }
    emit('call-ended')
}

// Send chat message
export function sendMessage(message: string) {
    if (state.socket?.connected && message.trim()) {
        state.socket.emit('chat-message', { message })
        emit('message-sent', message)
    }
}

// Send typing indicator
export function sendTyping(isTyping: boolean) {
    if (state.socket?.connected) {
        state.socket.emit('typing', { isTyping })
    }
}

// Send game invite
export function sendGameInvite(gameId: string) {
    if (state.socket?.connected) {
        state.socket.emit('game-invite', { gameId })
        emit('game-invite-sent', gameId)
        console.log(`🎮 Sending game invite: ${gameId}`)
    }
}

// Accept game invite
export function acceptGame(gameId: string) {
    if (state.socket?.connected) {
        state.socket.emit('game-accept', { gameId })
        console.log(`✅ Accepting game: ${gameId}`)
    }
}

// Decline game invite
export function declineGame(gameId: string) {
    if (state.socket?.connected) {
        state.socket.emit('game-decline', { gameId })
        console.log(`❌ Declining game: ${gameId}`)
    }
}

// Send game move
export function sendGameMove(gameId: string, move: any) {
    if (state.socket?.connected) {
        state.socket.emit('game-move', { gameId, move })
    }
}

export function sendGameRequestState(gameId: string) {
    if (state.socket?.connected) {
        state.socket.emit('game-request-state', { gameId })
    }
}

export function getRemoteStream() {
    return state.remoteStream
}

export function isInCall() {
    return state.isInCall
}

export function getSocketId() {
    return state.socket?.id
}

// Create peer connection
function createPeerConnection(): RTCPeerConnection {
    const pc = new RTCPeerConnection(ICE_SERVERS)

    // Add local tracks
    if (state.localStream) {
        console.log('📤 Adding local tracks to peer connection')
        state.localStream.getTracks().forEach(track => {
            console.log(`  - Adding ${track.kind} track`)
            pc.addTrack(track, state.localStream!)
        })
    } else {
        console.warn('⚠️ No local stream available when creating peer connection!')
    }

    // Handle remote tracks
    pc.ontrack = (event) => {
        console.log('📹 Received remote track:', event.track.kind)
        if (!state.remoteStream) {
            state.remoteStream = new MediaStream()
        }
        event.streams[0]?.getTracks().forEach(track => {
            state.remoteStream!.addTrack(track)
        })
        emit('remote-stream', state.remoteStream)
    }

    // Handle ICE candidates
    pc.onicecandidate = (event) => {
        if (event.candidate) {
            console.log('🧊 Sending ICE candidate:', event.candidate.type)
            if (state.socket?.connected) {
                state.socket.emit('ice-candidate', { candidate: event.candidate.toJSON() })
            }
        }
    }

    // ICE gathering state
    pc.onicegatheringstatechange = () => {
        console.log('🧊 ICE gathering state:', pc.iceGatheringState)
    }

    // ICE connection state
    pc.oniceconnectionstatechange = () => {
        console.log('🧊 ICE connection state:', pc.iceConnectionState)
        if (pc.iceConnectionState === 'failed') {
            console.error('❌ ICE connection failed - trying to restart')
            pc.restartIce()
        }
    }

    // Connection state changes
    pc.onconnectionstatechange = () => {
        console.log('🔗 Connection state:', pc.connectionState)
        emit('connection-state', pc.connectionState)

        if (pc.connectionState === 'connected') {
            state.isInCall = true
            emit('call-connected')
        } else if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
            emit('call-disconnected')
        }
    }

    return pc
}

// Start call (as initiator)
async function startCall(isInitiator: boolean) {
    console.log(`📞 Starting call (initiator: ${isInitiator})`)

    state.peerConnection = createPeerConnection()

    if (isInitiator) {
        try {
            const offer = await state.peerConnection.createOffer()
            await state.peerConnection.setLocalDescription(offer)

            if (state.socket?.connected) {
                state.socket.emit('offer', { offer: offer })
            }
        } catch (err) {
            console.error('❌ Failed to create offer:', err)
            emit('error', 'Failed to start call')
        }
    }
}

// Handle incoming offer
async function handleOffer(offer: RTCSessionDescriptionInit) {
    state.peerConnection = createPeerConnection()

    try {
        await state.peerConnection.setRemoteDescription(new RTCSessionDescription(offer))
        const answer = await state.peerConnection.createAnswer()
        await state.peerConnection.setLocalDescription(answer)

        if (state.socket?.connected) {
            state.socket.emit('answer', { answer: answer })
        }
    } catch (err) {
        console.error('❌ Failed to handle offer:', err)
        emit('error', 'Failed to connect')
    }
}

// Handle incoming answer
async function handleAnswer(answer: RTCSessionDescriptionInit) {
    try {
        if (state.peerConnection) {
            await state.peerConnection.setRemoteDescription(new RTCSessionDescription(answer))
        }
    } catch (err) {
        console.error('❌ Failed to handle answer:', err)
    }
}

// Handle incoming ICE candidate
async function handleIceCandidate(candidate: RTCIceCandidateInit) {
    try {
        if (state.peerConnection) {
            await state.peerConnection.addIceCandidate(new RTCIceCandidate(candidate))
        }
    } catch (err) {
        console.error('❌ Failed to add ICE candidate:', err)
    }
}

// Clean up call resources
function cleanupCall() {
    if (state.peerConnection) {
        state.peerConnection.close()
        state.peerConnection = null
    }

    if (state.remoteStream) {
        state.remoteStream.getTracks().forEach(track => track.stop())
        state.remoteStream = null
    }

    state.isInCall = false
    state.partnerId = null
}

// Get state
export function getState() {
    return {
        isConnected: state.isConnected,
        isInCall: state.isInCall,
        partnerId: state.partnerId,
        hasLocalStream: !!state.localStream,
        hasRemoteStream: !!state.remoteStream
    }
}

// Disconnect completely
export function disconnect() {
    cleanupCall()
    stopLocalStream()

    if (state.socket) {
        state.socket.disconnect()
        state.socket = null
    }

    state.isConnected = false
}
