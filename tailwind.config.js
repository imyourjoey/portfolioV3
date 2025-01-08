/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", // Include the Vite HTML entry point
    "./src/**/*.{js,jsx,ts,tsx}", // Include all source files
  ],
  theme: {
    extend: {}, // You can customize your theme here
  },
  plugins: [require("tailwindcss-font-inter")],
};
