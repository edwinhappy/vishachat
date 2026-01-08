// Matchmaking queue for random pairing

import type { User } from '../types/events.js'

class MatchMaker {
    private queue: Map<string, User> = new Map()
    private users: Map<string, User> = new Map()

    // Add user to the system
    addUser(socketId: string): User {
        const user: User = {
            id: this.generateId(),
            socketId: socketId,
            partnerId: null,
            inQueue: false,
            joinedAt: Date.now()
        }
        this.users.set(socketId, user)
        return user
    }

    // Remove user from the system
    removeUser(socketId: string): User | undefined {
        const user = this.users.get(socketId)
        if (user) {
            this.queue.delete(socketId)
            this.users.delete(socketId)
        }
        return user
    }

    // Get user by socket ID
    getUser(socketId: string): User | undefined {
        return this.users.get(socketId)
    }

    // Add user to matchmaking queue
    joinQueue(socketId: string): { position: number; matched: User | null } {
        const user = this.users.get(socketId)
        if (!user) {
            return { position: -1, matched: null }
        }

        // If already has a partner, disconnect first
        if (user.partnerId) {
            this.unpair(socketId)
        }

        // Try to find a match immediately
        const match = this.findMatch(socketId)
        if (match) {
            this.pair(socketId, match.socketId)
            return { position: 0, matched: match }
        }

        // No match found, add to queue
        user.inQueue = true
        this.queue.set(socketId, user)
        return { position: this.queue.size, matched: null }
    }

    // Leave matchmaking queue
    leaveQueue(socketId: string): void {
        const user = this.users.get(socketId)
        if (user) {
            user.inQueue = false
            this.queue.delete(socketId)
        }
    }

    // Find a random match from queue
    private findMatch(excludeSocketId: string): User | null {
        const candidates = Array.from(this.queue.values())
            .filter(u => u.socketId !== excludeSocketId)

        if (candidates.length === 0) return null

        // Random selection
        const randomIndex = Math.floor(Math.random() * candidates.length)
        return candidates[randomIndex]
    }

    // Pair two users together
    private pair(socketId1: string, socketId2: string): void {
        const user1 = this.users.get(socketId1)
        const user2 = this.users.get(socketId2)

        if (user1 && user2) {
            user1.partnerId = socketId2
            user1.inQueue = false
            user2.partnerId = socketId1
            user2.inQueue = false

            this.queue.delete(socketId1)
            this.queue.delete(socketId2)
        }
    }

    // Unpair a user from their partner
    unpair(socketId: string): string | null {
        const user = this.users.get(socketId)
        if (!user || !user.partnerId) return null

        const partnerId = user.partnerId
        const partner = this.users.get(partnerId)

        user.partnerId = null
        if (partner) {
            partner.partnerId = null
        }

        return partnerId
    }

    // Get partner socket ID
    getPartner(socketId: string): string | null {
        const user = this.users.get(socketId)
        return user?.partnerId || null
    }

    // Get online count
    getOnlineCount(): number {
        return this.users.size
    }

    // Get queue size
    getQueueSize(): number {
        return this.queue.size
    }

    // Generate unique ID
    private generateId(): string {
        return Math.random().toString(36).substring(2, 9)
    }
}

export const matchMaker = new MatchMaker()
