import { Server } from 'socket.io'

type PlayerSymbol = 'X' | 'O'

interface TicTacToeState {
    type: 'tictactoe'
    players: Record<string, PlayerSymbol> // socketId -> Symbol
    board: (PlayerSymbol | null)[]
    turn: string // socketId
    winner: string | 'draw' | null // socketId or 'draw'
    winningLine: number[] | null
    isOver: boolean
}

type GameState = TicTacToeState | { type: 'generic'; data: any }

class GameManager {
    private games = new Map<string, GameState>() // Key: sorted pair of socketIds
    private io: Server | null = null

    setIO(io: Server) {
        this.io = io
    }

    private getGameKey(p1: string, p2: string): string {
        return [p1, p2].sort().join(':')
    }

    createGame(p1: string, p2: string, gameType: string) {
        if (!this.io) return

        const key = this.getGameKey(p1, p2)
        console.log(`GM: Creating game [${gameType}] for key: ${key}`)

        if (gameType === 'tictactoe') {
            // Randomize who starts / who is X
            const players = [p1, p2]
            const startIndex = Math.floor(Math.random() * 2)
            const xPlayer = players[startIndex]
            const oPlayer = players[1 - startIndex]

            const state: TicTacToeState = {
                type: 'tictactoe',
                players: {
                    [xPlayer]: 'X',
                    [oPlayer]: 'O'
                },
                board: Array(9).fill(null),
                turn: xPlayer, // X always starts
                winner: null,
                winningLine: null,
                isOver: false
            }

            this.games.set(key, state)
            this.broadcastState(key, state)
        } else {
            // Generic fallback for other games
            this.games.set(key, { type: 'generic', data: {} })
        }
    }

    handleMove(userId: string, gameId: string, move: any, partnerId: string) {
        if (!this.io) return

        const key = this.getGameKey(userId, partnerId)
        const state = this.games.get(key)

        if (!state) {
            console.log(`GM: handleMove failed - game not found for key: ${key}`)
            return
        }

        if (state.type === 'tictactoe') {
            this.handleTicTacToeMove(userId, state, move)
            this.broadcastState(key, state)
        } else {
            // Relay generic moves for other games (Truth or Dare etc)
            // Just update generic state or just relay via handler?
            // The handler already does simple relay. 
            // If we want server authority for others, we implement here. 
            // For now, we only authoritatively handle TicTacToe. 
            // But we should propagate 'game-state' generically? 
            // Or fallback to relay in handler if not tictactoe? 
            // I'll assume handler calls this ONLY for TTT or generically?
            // Let's decide handler delegates ALL 'game-move' here.
            // If generic, we just relay generic event back (or do nothing and let handler do it?)
            // The handler does `io.to(partner).emit('game-move')`. 
            // If I move logic here, I should handle broadcast.
            // But 'game-move' event is client-side delta. 'game-state' is snapshot.
            // For generic games, I might just relay the delta AND generic state?
            // Let's keep generic games as relay-only in handler for minimal disruption to them,
            // and only intercept TTT.
        }
    }

    private handleTicTacToeMove(userId: string, state: TicTacToeState, move: any) {
        // Handle reset first (valid even if game is over)
        if (move.type === 'reset') {
            // Reset board but keep players
            state.board = Array(9).fill(null)
            state.winner = null
            state.winningLine = null
            state.isOver = false
            // Turn logic: loser starts? or swap?
            // Current implementation: turn stays with whoever had it?
            // Actually, keep it simple: swap turn relative to last game starter?
            // Or just random?
            // Ideally: keep turn as is (whoever didn't make last move starts?)
            return
        }

        if (state.isOver) return
        if (state.turn !== userId) return // Not your turn
        if (move.type !== 'move') return

        const index = move.index
        if (typeof index !== 'number' || index < 0 || index > 8) return
        if (state.board[index] !== null) return // Cell taken

        // Execute move
        state.board[index] = state.players[userId]

        // Check win
        if (this.checkWin(state)) {
            state.winner = userId
            state.isOver = true
        } else if (this.checkDraw(state)) {
            state.winner = 'draw'
            state.isOver = true
        } else {
            // Switch turn
            const playerIds = Object.keys(state.players)
            state.turn = playerIds.find(id => id !== userId)!
        }
    }

    private checkWin(state: TicTacToeState): boolean {
        const wins = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ]

        for (const line of wins) {
            const [a, b, c] = line
            if (state.board[a] && state.board[a] === state.board[b] && state.board[b] === state.board[c]) {
                state.winningLine = line
                return true
            }
        }
        return false
    }

    private checkDraw(state: TicTacToeState): boolean {
        return state.board.every(cell => cell !== null)
    }

    private broadcastState(key: string, state: GameState) {
        if (!this.io) return
        const [p1, p2] = key.split(':')

        // Send to both players
        // We wrap it in 'game-state' event
        this.io.to(p1).emit('game-state', { gameId: state.type === 'tictactoe' ? 'tictactoe' : 'generic', state })
        this.io.to(p2).emit('game-state', { gameId: state.type === 'tictactoe' ? 'tictactoe' : 'generic', state })
    }

    requestState(userId: string, partnerId: string) {
        if (!this.io) return
        const key = this.getGameKey(userId, partnerId)
        const state = this.games.get(key)

        console.log(`GM: Request state for ${userId} (Key: ${key}). Found: ${!!state}`)

        if (state) {
            this.io.to(userId).emit('game-state', { gameId: state.type === 'tictactoe' ? 'tictactoe' : 'generic', state })
        }
    }

    handleDisconnect(userId: string) {
        // Find games with this user
        // Since we key by "p1:p2", we iterate. Map size is small.
        for (const [key, state] of this.games.entries()) {
            if (key.includes(userId)) {
                // Determine partner
                const ids = key.split(':')
                const partnerId = ids.find(id => id !== userId)

                // End game or just notify?
                // User requirement: "Game cleanup must be automatic and safe."
                // "Ensure the game correctly reacts to: A participant leaving..."
                this.games.delete(key) // Destroy game

                if (partnerId && this.io) {
                    this.io.to(partnerId).emit('game-ended', { reason: 'partner-disconnected' })
                }
            }
        }
    }
}

export const gameManager = new GameManager()
