import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          400: "#4CC9F0",
          500: "#4895EF",
          600: "#4361EE",
        },
        accent: {
          400: "#F5A524",
          500: "#F3722C",
          600: "#C8553D",
        },
      },
      backgroundImage: {
        grid: "radial-gradient(circle at center, rgba(255,255,255,0.08) 1px, transparent 1px)",
      },
      fontFamily: {
        sans: ["Inter", "var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["Orbitron", "var(--font-orbitron)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
