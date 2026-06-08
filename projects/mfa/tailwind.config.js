/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui"]
      },
      colors: {
        ink: "#0d2d78",
        navy: "#123b92",
        steel: "#c3cce0",
        silver: "#e8edf7",
        frost: "rgba(255,255,255,0.08)"
      },
      boxShadow: {
        luxury: "0 30px 100px rgba(0, 42, 120, 0.35)",
        glass: "inset 0 1px 0 rgba(255,255,255,0.18), 0 24px 80px rgba(0,0,0,0.36)"
      }
    }
  },
  plugins: []
};
