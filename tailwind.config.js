/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {},
    screens: {
      '2xl': { 'max': '2560' },
      // => @media (max-width: 1535px) { ... }

      'xl': { 'max': '1920px' },
      // => @media (max-width: 1279px) { ... }

      'lg': { 'max': '1440px' },
      // => @media (max-width: 1023px) { ... }

      'md': { 'max': '840px' },
      // => @media (max-width: 767px) { ... }

      'sm': { 'max': '400px' },
      // => @media (max-width: 639px) { ... }
    }
  },
  plugins: [],
}