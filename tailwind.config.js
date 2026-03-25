/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fffdf0',
          100: '#fff9d6',
          200: '#fff0ad',
          300: '#ffe175',
          400: '#ffd03d',
          500: '#ffb71a',
          600: '#e69500',
          700: '#bf7100',
          800: '#995800',
          900: '#7d4a00',
        },
      },
    },
  },
  plugins: [],
}
