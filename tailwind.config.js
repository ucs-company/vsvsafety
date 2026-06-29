/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        safety: {
          blue: '#1e40af',
          'blue-light': '#3b82f6',
          orange: '#ea580c',
          'orange-light': '#f97316',
          dark: '#1e293b',
          gray: '#64748b',
          'gray-light': '#f1f5f9',
        }
      }
    },
  },
  plugins: [],
}
