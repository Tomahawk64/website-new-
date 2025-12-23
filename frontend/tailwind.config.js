/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  darkMode: ["class"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        brand: {
          primary: "#0A1930",
          secondary: "#1E293B",
          accent: "#D4AF37",
          background: "#020617",
          foreground: "#F8FAFC",
          mutedForeground: "#94A3B8",
          border: "#1E293B",
        },
      },
    },
  },
  plugins: [],
};
