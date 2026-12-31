/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171A2E',
        paper: '#F6F7FC',
        brand: '#4338CA',
        violet2: '#7C3AED',
        blue2: '#2563EB',
        coral: '#FBBF24',
        sky: '#E3E7FF',
      },
      boxShadow: {
        soft: '0 12px 34px rgba(23,32,51,.08)',
      },
    },
  },
  plugins: [],
}
