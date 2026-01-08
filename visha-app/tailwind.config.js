/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                // Primary emerald green
                "primary": "#2bee6c",
                "primary-dark": "#21b953",

                // Backgrounds
                "background-light": "#f6f8f6",
                "background-dark": "#102216",
                "surface-dark": "#1c271f",
                "surface-darker": "#111813",

                // Accent colors (from game cards & features)
                "accent-blue": "#3b82f6",
                "accent-purple": "#a855f7",
                "accent-amber": "#f59e0b",
                "accent-rose": "#f43f5e",
                "accent-teal": "#14b8a6",
                "accent-orange": "#f97316",

                // Semantic
                "danger": "#ef4444",
                "success": "#22c55e",
            },
            fontFamily: {
                "display": ["Plus Jakarta Sans", "sans-serif"],
                "body": ["Noto Sans", "sans-serif"],
            },
            borderRadius: {
                "DEFAULT": "0.5rem",
                "lg": "1rem",
                "xl": "1.5rem",
                "2xl": "2rem",
                "full": "9999px",
            },
            boxShadow: {
                'glow': '0 0 20px rgba(43, 238, 108, 0.15)',
                'glow-lg': '0 0 40px rgba(43, 238, 108, 0.25)',
            },
            backgroundImage: {
                'glow-radial': 'radial-gradient(circle at center, rgba(43, 238, 108, 0.15) 0%, rgba(17, 24, 19, 0) 70%)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'shimmer': 'shimmer 1.5s infinite',
            },
            keyframes: {
                shimmer: {
                    '100%': { transform: 'translateX(100%)' },
                },
            },
        },
    },
    plugins: [],
}
