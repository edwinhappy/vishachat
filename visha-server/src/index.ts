// Visha Backend Server - Entry Point

import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import { setupSocketHandlers } from './socket/handler.js'
import type { ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData } from './types/events.js'

const PORT = process.env.PORT || 3001

// Express app
const app = express()
app.use(cors())
app.use(express.json())

// HTTP server
const httpServer = createServer(app)

// Socket.io server with CORS
const io = new Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>(httpServer, {
    cors: {
        origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
        methods: ['GET', 'POST']
    }
})

// Setup socket handlers
setupSocketHandlers(io)

// Health check endpoint
app.get('/', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'Visha Signaling Server',
        version: '1.0.0'
    })
})

app.get('/health', (_req, res) => {
    res.json({ status: 'healthy' })
})

// Start server
httpServer.listen(PORT, () => {
    console.log(`
  🚀 Visha Signaling Server is running!
  
  📡 HTTP:   http://localhost:${PORT}
  🔌 Socket: ws://localhost:${PORT}
  
  Waiting for connections...
  `)
})
