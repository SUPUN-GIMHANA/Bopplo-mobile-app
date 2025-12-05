/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './app/**/*.{js,ts,tsx}', 
    './screens/**/*.{js,jsx,ts,tsx}', 
    './utils/**/*.{js,ts,tsx}', 
    './store/**/*.{js,ts,tsx}',
    './navigation/**/*.{js,ts,tsx}',
    './assets/**/*.{js,ts,jsx,tsx}'
  ],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        playwrite: ['Playwrite-US-Modern'],
      },
    },
  },
  plugins: [],
};
