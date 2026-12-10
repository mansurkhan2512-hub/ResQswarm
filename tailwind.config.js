/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#04070D",
        graphite: "#090F1A",
        panel: "#0D1524",
        elevated: "#131F33",
        borderline: "#1E304D",
        electric: "#00F0FF",
        "electric-dim": "#0284C7",
        neonviolet: "#A855F7",
        neonpink: "#EC4899",
        emergency: "#FF3B5C",
        amberwarn: "#FFB020",
        operational: "#10F5A0",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        display: ["Orbitron", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "neon-cyan": "0 0 20px rgba(0, 240, 255, 0.22), inset 0 0 12px rgba(0, 240, 255, 0.06)",
        "neon-violet": "0 0 22px rgba(168, 85, 247, 0.22), inset 0 0 12px rgba(168, 85, 247, 0.06)",
        "neon-emerald": "0 0 18px rgba(16, 245, 160, 0.2)",
        "neon-red": "0 0 18px rgba(255, 59, 92, 0.24)",
      },
    },
  },
  plugins: [],
};
