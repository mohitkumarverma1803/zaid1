/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        tusker: ['"Tusker Grotesk"', 'sans-serif'],
        migra: ['"Migra"', 'sans-serif'],
        neue: ['"Neue"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
