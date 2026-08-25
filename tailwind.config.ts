import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{mdx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ruin: {
          950: "#05080a",
          900: "#0a1013",
          850: "#0e161a",
          800: "#132026",
          700: "#1b2f36",
          600: "#2a4550",
        },
        toxic: {
          DEFAULT: "#8aff3c",
          dim: "#5ab52a",
          dark: "#2d5c15",
        },
        ember: {
          DEFAULT: "#ffb84d",
          dim: "#c78a35",
        },
        blood: {
          DEFAULT: "#ff4d5e",
          dim: "#b3323e",
        },
        void: {
          DEFAULT: "#b26bff",
          dim: "#7d49b3",
        },
        ash: {
          DEFAULT: "#aebfc4",
          dim: "#6f848a",
          faint: "#46585e",
        },
      },
      fontFamily: {
        display: ["var(--font-orbitron)", "sans-serif"],
        heading: ["var(--font-chakra)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        "neon-toxic": "0 0 6px rgba(138,255,60,.55), 0 0 24px rgba(138,255,60,.22)",
        "neon-ember": "0 0 6px rgba(255,184,77,.55), 0 0 24px rgba(255,184,77,.22)",
        "neon-blood": "0 0 6px rgba(255,77,94,.55), 0 0 24px rgba(255,77,94,.22)",
        "neon-void": "0 0 6px rgba(178,107,255,.55), 0 0 24px rgba(178,107,255,.22)",
        "card-ruin": "inset 0 1px 0 rgba(138,255,60,.06), 0 8px 32px rgba(0,0,0,.5)",
      },
      clipPath: {
        corner: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
        cornerSm: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
      },
      keyframes: {
        glitchTop: {
          "0%, 100%": { clipPath: "inset(0 0 85% 0)", transform: "translate(0)" },
          "20%": { clipPath: "inset(0 0 86% 0)", transform: "translate(-2px, 1px)" },
          "40%": { clipPath: "inset(0 0 82% 0)", transform: "translate(2px, -1px)" },
          "60%": { clipPath: "inset(0 0 88% 0)", transform: "translate(-1px, 0)" },
          "80%": { clipPath: "inset(0 0 84% 0)", transform: "translate(1px, 1px)" },
        },
        glitchBottom: {
          "0%, 100%": { clipPath: "inset(80% 0 0 0)", transform: "translate(0)" },
          "20%": { clipPath: "inset(84% 0 0 0)", transform: "translate(2px, -1px)" },
          "40%": { clipPath: "inset(78% 0 0 0)", transform: "translate(-2px, 1px)" },
          "60%": { clipPath: "inset(86% 0 0 0)", transform: "translate(1px, 0)" },
          "80%": { clipPath: "inset(82% 0 0 0)", transform: "translate(-1px, -1px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "92%": { opacity: "1" },
          "93%": { opacity: "0.6" },
          "94%": { opacity: "1" },
          "97%": { opacity: "0.8" },
          "98%": { opacity: "1" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        glitchTop: "glitchTop 3s infinite steps(1)",
        glitchBottom: "glitchBottom 2.7s infinite steps(1)",
        scan: "scan 7s linear infinite",
        flicker: "flicker 6s linear infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
