/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'emerald-gold': '#c5a358', // Warna emas elegan ala perumahan
        'emerald-dark': '#1a2e26', // Warna hijau gelap mewah
      }
    },
  },
  plugins: [],
}