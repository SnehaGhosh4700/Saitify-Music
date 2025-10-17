/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'spotify-green': '#1db954',
        'spotify-black': '#191414',
        'spotify-dark': '#121212',
        'spotify-gray': '#b3b3b3',
      },
    },
  },
  plugins: [],
};
