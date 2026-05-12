/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#0a2f1f',
          medium: '#1a3a2e',
          light: '#1a4d3a',
        },
        accent: {
          lime: '#7eff00',
          lightLime: '#6fef00',
        },
        secondary: {
          border: '#2a6d5a',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}