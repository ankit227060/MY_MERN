/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      fontFamily: {
        'sans': 'Poppins',
      },
      colors: {
        blue: {
          390: '#7e5bef'
        }
      },
      screens: {
        'small': { 'max': "1200px" },
        // 'verysmall': {'max': "299px"},
        // 'small': '400px',
        // 'medium': '768px',
        // 'large': {'max': '1070px'},
      },
    },
  },
  plugins: [],
}