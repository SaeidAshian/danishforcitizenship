/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        paper: '#F7F8F5',
        brand: '#1E6657',
        coral: '#E8A38C',
        sky: '#DDEAF1',
      },
      boxShadow: {
        soft: '0 12px 34px rgba(23,32,51,.08)',
      },
    },
  },
  plugins: [],
}
