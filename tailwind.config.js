/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    navy: "#050505", // Pure Obsidian
                    blue: "var(--brand-dynamic)", // Dynamic mapping!
                    cyan: "#DC0E0E", // Innovation Red
                    pink: "#FE6244", // Power Orange
                    soft: "#FFDEB9", // Soft Cream
                    primary: "var(--brand-dynamic)", // Alias for blue
                    secondary: "#DC0E0E", // Alias for cyan
                    dynamic: "var(--brand-dynamic)",
                    slate: "#94a3b8",
                    dark: "#000000",
                },
                primary: {
                    base: "#62109F", // Matches brand-blue
                    light: "#bae6fd",
                    dark: "#0369a1",
                },
                bg: {
                    primary: "#050505",
                    secondary: "#0f172a",
                    tertiary: "#1e293b",
                    dark: "#000000",
                }
            },
            fontFamily: {
                sans: ['Manrope', 'sans-serif'],
                manrope: ['Manrope', 'sans-serif'],
                primary: ['Manrope', 'sans-serif'],
                heading: ['Manrope', 'sans-serif'],
                display: ['Manrope', 'sans-serif'],
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
                'header': '4rem',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                }
            }
        },
    },
    plugins: [],
}
