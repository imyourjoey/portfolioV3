/** @type {import('tailwindcss').Config} */
import interFont from "tailwindcss-font-inter";

export default {
  content: [
    "./index.html", // Include the Vite HTML entry point
    "./src/**/*.{js,jsx,ts,tsx}", // Include all source files
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#1d1d1f", muted: "#68686e" },
        page: "#f5f7fb",
        tile: { DEFAULT: "#ffffff", hover: "#eaeff7" },
        accent: { DEFAULT: "#1d1d1f", hover: "#3a3a3d", soft: "#3b8eea" },
      },
    },
  },
  plugins: [interFont],
};
