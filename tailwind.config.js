/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#faf5ed',
          DEFAULT: '#f3ecd8',
          dark: '#e8dcc8',
        },
        ink: {
          DEFAULT: '#3d2c2c',
          light: '#5c4a3a',
          lighter: '#8a7a6a',
        },
        accent: {
          rose: '#c17a5d',
          olive: '#7a8b5c',
          gold: '#c4a35a',
          sky: '#8a9fb8',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Noto Serif SC', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'torn': '2rem 1.5rem 3rem 1rem / 2rem 2.5rem 1.5rem 3rem',
        'torn-sm': '1rem 0.8rem 1.5rem 0.5rem / 1rem 1.2rem 0.8rem 1.5rem',
      },
    },
  },
  plugins: [],
}