/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors (from your palette)
        primary: {
          50: '#f0f4f8',
          100: '#d9e6f2',
          200: '#b3cce5',
          300: '#8db3d8',
          400: '#6699cb',
          500: '#003459', // Deep navy blue (now primary)
          600: '#002a47',
          700: '#002035',
          800: '#001529',
          900: '#000b1d',
        },
        secondary: {
          50: '#e6f7ff',
          100: '#bae7ff',
          200: '#91d5ff',
          300: '#69c0ff',
          400: '#40a9ff',
          500: '#8F2D56', // Updated burgundy/wine color
          600: '#7a2649',
          700: '#651f3c',
          800: '#50182f',
          900: '#3b1122',
        },
        accent: {
          50: '#e6f9ff',
          100: '#b3ecff',
          200: '#80dfff',
          300: '#4dd2ff',
          400: '#1ac5ff',
          500: '#0081a7', // Medium blue
          600: '#006d8f',
          700: '#005977',
          800: '#00455f',
          900: '#003147',
        },
        teal: {
          50: '#e6fffc',
          100: '#b3fff6',
          200: '#80fff0',
          300: '#4dffea',
          400: '#1affe4',
          500: '#00afb9', // Teal
          600: '#009aa3',
          700: '#00858d',
          800: '#007077',
          900: '#005b61',
        },
        neutral: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#A9D6E5', // Light blue-gray
          600: '#8bb8c7',
          700: '#6d9aa9',
          800: '#4f7c8b',
          900: '#315e6d',
        },
      },
    },
  },
  plugins: [],
};
