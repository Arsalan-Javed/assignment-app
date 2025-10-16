/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],

  theme: {
    extend: {
      colors: {
        primary: "#4299F7",       
        secondary: "#9333EA",   
        accent: "#F59E0B",       
        dark: "#0F172A",         
        light: "#F1F5F9",      
        success: "#22C55E",
        danger: "#EF4444",
        cream: "#FAF8F3",
      },

      backgroundImage: {
        "hero-pattern": "url('/assets/bg-pattern.svg')",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg, var(--tw-gradient-stops))",
      },

      fontFamily: {
        sans: ["Nunito", "sans-serif"],
        heading: ["Nunito", "sans-serif"],
      },

      boxShadow: {
        soft: "0 4px 10px rgba(0,0,0,0.1)",
        glow: "0 0 15px rgba(59,130,246,0.5)",
      },
    },
  },

  plugins: [
  require('tailwind-scrollbar-hide')
],
};
