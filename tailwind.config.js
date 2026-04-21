/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#010108",
        "void-2": "#06060F",
        "void-3": "#0B0B1A",
        panel: "#0D0D1F",
        border: "#1A1A35",
        "border-bright": "#2A2A50",
        cyan: {
          DEFAULT: "#00F0FF",
          dim: "#00B8C8",
          glow: "rgba(0,240,255,0.15)",
        },
        magenta: {
          DEFAULT: "#FF2060",
          dim: "#CC1A4D",
          glow: "rgba(255,32,96,0.15)",
        },
        amber: {
          DEFAULT: "#FFD700",
          dim: "#CCB000",
          glow: "rgba(255,215,0,0.15)",
        },
        text: {
          primary: "#E8E8F5",
          secondary: "#8888AA",
          muted: "#44446A",
        },
      },
      fontFamily: {
        display: ["'Bebas Neue'", "cursive"],
        mono: ["'Space Mono'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 8s linear infinite",
        flicker: "flicker 0.15s infinite",
        scanline: "scanline 8s linear infinite",
        "border-spin": "border-spin 4s linear infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        "border-spin": {
          "0%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
          "100%": { "background-position": "0% 50%" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)",
        "grid-pattern-bright":
          "linear-gradient(rgba(0,240,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.07) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-sm": "40px 40px",
        "grid-md": "60px 60px",
        "grid-lg": "80px 80px",
      },
    },
  },
  plugins: [],
};
