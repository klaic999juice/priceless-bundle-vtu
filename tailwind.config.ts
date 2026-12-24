import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ember: {
          50: "rgb(var(--ember-50) / <alpha-value>)",
          100: "rgb(var(--ember-100) / <alpha-value>)",
          200: "rgb(var(--ember-200) / <alpha-value>)",
          300: "rgb(var(--ember-300) / <alpha-value>)",
          400: "rgb(var(--ember-400) / <alpha-value>)",
          500: "rgb(var(--ember-500) / <alpha-value>)",
          600: "rgb(var(--ember-600) / <alpha-value>)",
          700: "rgb(var(--ember-700) / <alpha-value>)",
          800: "rgb(var(--ember-800) / <alpha-value>)",
          900: "rgb(var(--ember-900) / <alpha-value>)",
        },
        flame: {
          400: "#ff6b35",
          500: "#f43f1e",
          600: "#d92d0b",
          700: "#b31f06",
        },
        gold: {
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        coal: {
          900: "rgb(var(--coal-900) / <alpha-value>)",
          850: "rgb(var(--coal-850) / <alpha-value>)",
          800: "rgb(var(--coal-800) / <alpha-value>)",
          700: "rgb(var(--coal-700) / <alpha-value>)",
          600: "rgb(var(--coal-600) / <alpha-value>)",
          500: "rgb(var(--coal-500) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "fire-gradient": "linear-gradient(135deg, #d92d0b 0%, #f97316 45%, #fbbf24 100%)",
        "fire-soft": "linear-gradient(135deg, rgba(217,45,11,0.18) 0%, rgba(249,115,22,0.12) 50%, rgba(251,191,36,0.10) 100%)",
      },
      boxShadow: {
        ember: "0 10px 40px -12px rgba(249,115,22,0.45)",
        "ember-sm": "0 4px 18px -6px rgba(249,115,22,0.4)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
