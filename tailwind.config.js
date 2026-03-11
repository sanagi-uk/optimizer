/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#121417',
          accent: '#3cff5a',
          card: '#1a1d21',
          border: '#2a2d32',
          muted: '#6b7280',
        }
      },
    },
  },
  plugins: [],
}

