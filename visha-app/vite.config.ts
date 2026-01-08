import { defineConfig } from 'vite'

export default defineConfig({
    base: './',
    server: {
        host: true,
        allowedHosts: true,
        // Proxy socket.io requests to backend (same ngrok URL)
        proxy: {
            '/socket.io': {
                target: 'http://localhost:3001',
                ws: true,
                changeOrigin: true,
            },
        },
    },
})
