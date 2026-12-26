/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Taken from the Vexella logo
        navy: '#04304b',
        teal: '#1fb6c9',
        orange: '#f6a02c',
        red: '#c8232c',
      },
      fontFamily: {
        sans: ['"Red Hat Text"', '"Segoe UI"', 'sans-serif'],
        display: ['"Red Hat Display"', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
