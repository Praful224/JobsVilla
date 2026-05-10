import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1120",
        panel: "#111827",
        panelSoft: "rgba(17, 24, 39, 0.72)",
        primaryBlue: "#3B82F6",
        successGreen: "#10B981",
        ink: "#F9FAFB"
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59, 130, 246, 0.22), 0 20px 80px rgba(59, 130, 246, 0.18)",
        greenGlow: "0 0 0 1px rgba(16, 185, 129, 0.2), 0 20px 70px rgba(16, 185, 129, 0.16)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 1px 1px, rgba(249,250,251,0.12) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
