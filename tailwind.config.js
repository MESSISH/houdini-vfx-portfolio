/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            screens: {
                'xs': '480px',
            },
            colors: {
                weta: {
                    black: '#050505',
                    dark: '#0a0a0a',
                    gray: '#1a1a1a',
                    accent: '#3b82f6', // Subtle blue tech
                }
            },
            fontFamily: {
                sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
                space: ['Space Grotesk', 'monospace'],
                mono: ['Space Grotesk', 'monospace'],
            },
        },
    },
    plugins: [],
}
