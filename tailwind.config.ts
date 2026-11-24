import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0b1528",
          850: "#0f1d36",
          800: "#132647",
          700: "#1e3a6a",
          600: "#2a508f",
        },
        terracotta: {
          500: "#d95a32",
          600: "#c44822",
          700: "#a93717",
        },
        cream: {
          50: "#faf8f5",
          100: "#f5f0e8",
          200: "#ebe4d8",
        },
        gold: {
          500: "#c89d56",
          600: "#b58842",
        }
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
