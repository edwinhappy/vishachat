// Simple hash-based router for SPA navigation

type Route = {
    path: string
    render: () => string
}

const routes: Route[] = []

export const router = {
    // Register a route
    add(path: string, render: () => string) {
        routes.push({ path, render })
    },

    // Navigate to a path
    navigate(path: string) {
        window.location.hash = path
    },

    // Get current path
    getCurrentPath(): string {
        return window.location.hash.slice(1) || '/'
    },

    // Render the current route
    render() {
        const app = document.getElementById('app')
        if (!app) return

        const path = this.getCurrentPath()
        const route = routes.find(r => r.path === path) || routes.find(r => r.path === '/')

        if (route) {
            app.innerHTML = route.render()
            // Scroll to top on route change
            window.scrollTo(0, 0)
        } else {
            // Show loading state if no routes yet
            app.innerHTML = `
        <div class="min-h-screen flex items-center justify-center bg-background-dark">
          <div class="text-center">
            <div class="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p class="text-white/60">Loading...</p>
          </div>
        </div>
      `
        }
    },

    // Initialize router
    async init() {
        // Show loading immediately
        this.render()

        // Import all pages and wait for them to load
        const pageImports = [
            import('./pages/Landing').then(m => {
                this.add('/', m.default)
                this.add('/landing', m.default)
            }),
            import('./pages/Auth').then(m => this.add('/auth', m.default)),
            import('./pages/CameraPreview').then(m => this.add('/camera', m.default)),
            import('./pages/VideoChat').then(m => this.add('/chat', m.default)),
            import('./pages/HowItWorks').then(m => this.add('/how-it-works', m.default)),
            import('./pages/Safety').then(m => this.add('/safety', m.default)),
            import('./pages/Games').then(m => this.add('/games', m.default)),
            import('./pages/GameActive').then(m => this.add('/game', m.default)),
            import('./pages/Profile').then(m => this.add('/profile', m.default)),
            import('./pages/Privacy').then(m => this.add('/privacy', m.default))
        ]

        // Wait for all pages to load
        await Promise.all(pageImports)

        // Now render the actual page
        this.render()

        // Listen for hash changes
        window.addEventListener('hashchange', () => this.render())
    }
}

// Global navigation helper
declare global {
    interface Window {
        navigateTo: (path: string) => void
    }
}

window.navigateTo = (path: string) => router.navigate(path)
