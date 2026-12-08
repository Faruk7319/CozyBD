import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F4EC",
        sand: "#E9DDCC",
        gold: {
          DEFAULT: "#C5A46D",
          light: "#D8BE90",
          dark: "#A6864E",
        },
        espresso: "#46382F",
        charcoal: "#282522",
        muted: "#6E6359",
        borderWarm: "#DFD3C0",
        success: "#2F6B4F",
        warning: "#B07A28",
        danger: "#9E3B33",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(70, 56, 47, 0.06)",
        card: "0 4px 18px rgba(70, 56, 47, 0.05)",
        gold: "0 6px 20px rgba(197, 164, 109, 0.25)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
