/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Barlow Condensed', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          red: '#D32F2F',
          gold: '#C9A84C',
          dark: '#0A0A0A',
          card: '#1A1A1A',
        }
      },
      letterSpacing: {
        widest2: '0.2em',
      }
    },
  },
  plugins: [],
}
