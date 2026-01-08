// Socket event types for WebRTC signaling

export interface User {
    id: string
    socketId: string
    partnerId: string | null
    inQueue: boolean
    joinedAt: number
}

// Generic WebRTC types for server (doesn't need browser-specific types)
type SDPData = { type: string; sdp: string }
type ICEData = { candidate: string; sdpMid?: string | null; sdpMLineIndex?: number | null }

// Client -> Server events
export interface ClientToServerEvents {
    'join-queue': () => void
    'leave-queue': () => void
    'offer': (data: { offer: SDPData }) => void
    'answer': (data: { answer: SDPData }) => void
    'ice-candidate': (data: { candidate: ICEData }) => void
    'chat-message': (data: { message: string }) => void
    'typing': (data: { isTyping: boolean }) => void
    'next': () => void
    'end-call': () => void
    // Game events
    'game-invite': (data: { gameId: string }) => void
    'game-accept': (data: { gameId: string }) => void
    'game-decline': (data: { gameId: string }) => void
    'game-move': (data: { gameId: string; move: any }) => void
    'game-request-state': (data: { gameId: string }) => void
}

// Server -> Client events
export interface ServerToClientEvents {
    'queue-joined': (data: { position: number }) => void
    'match-found': (data: { partnerId: string; isInitiator: boolean }) => void
    'offer': (data: { offer: SDPData }) => void
    'answer': (data: { answer: SDPData }) => void
    'ice-candidate': (data: { candidate: ICEData }) => void
    'chat-message': (data: { message: string; timestamp: number }) => void
    'typing': (data: { isTyping: boolean }) => void
    'peer-left': () => void
    'error': (data: { message: string }) => void
    'online-count': (data: { count: number }) => void
    // Game events
    'game-invite': (data: { gameId: string; from: string }) => void
    'game-accepted': (data: { gameId: string }) => void
    'game-declined': (data: { gameId: string }) => void
    'game-start': (data: { gameId: string }) => void
    'game-move': (data: { gameId: string; move: any }) => void
    'game-state': (data: { gameId: string; state: any }) => void
    'game-ended': (data: { reason: string }) => void
}

// Inter-server events (for scaling later)
export interface InterServerEvents { }

// Socket data
export interface SocketData {
    userId: string
}

