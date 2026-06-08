import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        carosaGreen: "#8BC53F",
        carosaBlue: "#1E4596",
        ink: "#111111",
        paper: "#f5f5f5"
      },
      boxShadow: {
        car: "0 28px 45px rgba(18, 29, 48, 0.26)",
        glass: "0 22px 55px rgba(20, 32, 64, 0.16)",
        phone: "0 28px 48px rgba(10, 23, 54, 0.22)",
        pill: "0 18px 34px rgba(30, 69, 150, 0.18)"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
