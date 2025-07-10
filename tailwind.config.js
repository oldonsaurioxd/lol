/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./app/components/**/*.{js,jsx,ts,tsx}",
    "./app/screens/**/*.{js,jsx,ts,tsx}",
    "./app/services/**/*.{js,jsx,ts,tsx}",
    "./app/auth/**/*.{js,jsx,ts,tsx}",
    "./app/sacar-producto/**/*.{js,jsx,ts,tsx}",
    "./app/consultar/**/*.{js,jsx,ts,tsx}",
    
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#4CAF50', // Main green
        'primary-dark': '#388E3C',
        'primary-light': '#C8E6C9',
        accent: '#FFC107', // An accent color if needed
        background: '#4CAF50',
        text: '#333333',
        'text-light': '#555555',
        border: '#DDDDDD',
        error: '#D32F2F',
      },
      spacing: {
        '128': '32rem', // Example of adding custom spacing
      },
      borderRadius: {
        'xl': '1rem', // Example of adding custom border radius
      }
    },
  },
  plugins: [],
}

