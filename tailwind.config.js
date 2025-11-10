/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          bg: '#0a0a0a',
          red: '#ff122e'
        }
      }
    }
  },
  plugins: []
}
