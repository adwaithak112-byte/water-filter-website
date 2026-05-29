/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfeff",
          100: "#cffafe",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          900: "#164e63",
        },
        mint: {
          500: "#10b981",
          600: "#059669",
        },
      },
      boxShadow: {
        premium: "0 20px 60px -24px rgba(15, 23, 42, 0.35)",
        glow: "0 18px 48px -24px rgba(8, 145, 178, 0.7)",
      },
    },
  },
  plugins: [],
};
