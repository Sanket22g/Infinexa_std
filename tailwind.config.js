/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primeBlue: "#0b5ba1",
        primeCyan: "#2ec4b6",
        darkBg: "#090814",
        cardBg: "#15132b",
        studioNavy: "#1c1938",
        studioViolet: "#7c5cff",
        studioPink: "#f43f8e",
        studioAmber: "#fb923c"
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
