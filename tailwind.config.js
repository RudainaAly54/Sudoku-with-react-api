/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paper': '#fefefe',
        'paper-shadow': '#e8e8e8',
        'ink': '#1a1a1a',
        'pencil': '#4a5568',
      },
      fontFamily: {
        'sudoku': ['Georgia', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
}

