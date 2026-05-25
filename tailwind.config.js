/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          light: '#1B315B',
          DEFAULT: '#0B1E3D',
          dark: '#050D1C',
        },
        gold: {
          light: '#FFD580',
          DEFAULT: '#F5A623',
          dark: '#C4800C',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
