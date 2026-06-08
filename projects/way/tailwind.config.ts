import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0436",
        panel: "rgba(255,255,255,0.08)",
        line: "rgba(255,255,255,0.14)",
        cyan: "#8EA7FF",
        mint: "#7C5CFF",
        amber: "#F5D06F"
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 22px 80px rgba(124, 92, 255, 0.24)",
        card: "0 18px 60px rgba(0, 0, 0, 0.28)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at 20% 20%, rgba(142,167,255,.22), transparent 32%), radial-gradient(circle at 80% 5%, rgba(124,92,255,.2), transparent 30%), linear-gradient(180deg, #0A0436 0%, #120A4E 45%, #0A0436 100%)"
      }
    }
  },
  plugins: []
};

export default config;
