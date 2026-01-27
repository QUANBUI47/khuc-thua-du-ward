// tailwind.config.js
const {heroui} = require("@heroui/react");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0d47a1',
          dark: '#0a3d91',
          light: '#1565c0',
        },
        danger: {
          DEFAULT: '#c41e3a',
          dark: '#a91d32',
          light: '#d32f2f',
        },
        secondary: {
          DEFAULT: '#1976d2',
          dark: '#1565c0',
          light: '#42a5f5',
        },
        accent: {
          DEFAULT: '#daa520',
          dark: '#b8860b',
          light: '#f4d03f',
        },
        text: {
          dark: '#212529',
          medium: '#495057',
          light: '#6c757d',
          white: '#ffffff',
        },
        bg: {
          white: '#ffffff',
          light: '#f8f9fa',
          section: '#ffffff',
        },
        border: {
          light: 'rgba(0, 0, 0, 0.1)',
          medium: 'rgba(0, 0, 0, 0.15)',
        },
      },
      boxShadow: {
        'custom': '0 2px 10px rgba(0, 0, 0, 0.1)',
        'custom-hover': '0 5px 20px rgba(0, 0, 0, 0.15)',
        'custom-lg': '0 10px 30px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
};