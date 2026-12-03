const colors = require('tailwindcss/colors')

module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        blue: colors.indigo,
        sky: colors.cyan,
      },
    },
  },
  plugins: [],
}
