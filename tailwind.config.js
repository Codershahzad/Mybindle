/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        avant: ['ITCAvantGarde', 'sans-serif'],
      },
      colors: {
        bgcolor: "#FF5349",
        bggraycolor: "#F2F2F2",
        
      },
    },
  },
  plugins: [],
};
