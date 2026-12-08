/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#102447',
        ink: '#182643',
        gold: '#C99239',
        paper: '#F8F6F1',
        plum: '#756175',
      },
      fontFamily: {
        sans: ['DM Sans', 'Noto Sans Malayalam', 'sans-serif'],
        malayalam: ['Noto Sans Malayalam', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
