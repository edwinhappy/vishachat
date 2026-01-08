import './styles/main.css'
import { router } from './router'

// Initialize the app - handle both cases for DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => router.init())
} else {
    // DOM already loaded
    router.init()
}
