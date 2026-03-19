/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#3b82f6',
          purple: '#8b5cf6',
          indigo: '#6366f1',
          'blue-light': '#60a5fa',
          'purple-light': '#a78bfa',
        },
        surface: {
          dark: '#0d1224',
          card: '#0e0c29',
          nav: '#0a0d23',
          border: '#1b2c68',
          'dark-2': '#0a0d37',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
