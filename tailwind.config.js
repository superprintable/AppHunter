/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './script.js'],
  theme: {
    extend: {
      colors: {
        brand: '#ff5f3a',
        ink: '#0f172a'
      },
      boxShadow: {
        glow: '0 20px 45px rgba(17, 24, 39, 0.14)'
      }
    }
  },
  plugins: []
};
