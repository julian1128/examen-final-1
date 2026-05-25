/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}"
  ],
  theme: {
    extend: {
      colors: {
        'dragon-fire': '#ef4444',
        'dragon-ice': '#3b82f6',
        'dragon-thunder': '#eab308',
        'dragon-shadow': '#6b21a8',
      }
    },
  },
  plugins: [],
}