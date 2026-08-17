import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ktm: {
          orange: "#FF6600",
          "orange-light": "#FF8533",
          "orange-dark": "#CC5200",
          "orange-glow": "rgba(255, 102, 0, 0.4)",
          black: "#050505",
          charcoal: "#111111",
          surface: "#181818",
          card: "#0d0d0d",
          border: "#262626",
          white: "#F5F5F5",
          gray: "#8E8E93",
          darkgray: "#2A2A2A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-sweep": "glowSweep 8s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        glowSweep: {
          "0%, 100%": { opacity: "0.3", transform: "translateX(-20%) scale(1)" },
          "50%": { opacity: "0.8", transform: "translateX(20%) scale(1.15)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      backgroundImage: {
        "radial-orange": "radial-gradient(circle, rgba(255,102,0,0.18) 0%, rgba(5,5,5,0) 70%)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
