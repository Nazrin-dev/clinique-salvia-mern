/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        dm: ['"DM Sans"', 'sans-serif'],
      },
      spacing: {
        13: "3.25rem", 
        17: "4.25rem", 
        35: "8.75rem", 
        50: "12.5rem",
      },
      width: {
        35: "8.75rem",
      },
      height: {
        17: "4.25rem",
      },
      boxShadow: {
        l: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
}
