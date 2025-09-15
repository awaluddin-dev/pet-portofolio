/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                'library-brown': {
                    100: '#f5f1e6',
                    200: '#e8dcc9',
                    300: '#d4c4a3',
                    400: '#b99f75',
                    500: '#a0855a',
                    600: '#836847',
                    700: '#69523a',
                    800: '#554332',
                    900: '#48392c',
                },
                'owl-theme': {
                    light: '#f5f1e6',
                    dark: '#48392c',
                    accent: '#4c6b94',
                    gold: '#d4af37',
                },
            },
            fontFamily: {
                serif: ['"Crimson Text"', 'serif'],
                display: ['"Playfair Display"', 'serif'],
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                'page-turn': 'pageTurn 1.5s ease-in-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                pageTurn: {
                    '0%': { transform: 'rotateY(0deg)' },
                    '100%': { transform: 'rotateY(180deg)' },
                },
            },
        },
    },
    plugins: [],
    darkMode: 'class',
};
