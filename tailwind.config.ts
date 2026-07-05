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
        gold: { DEFAULT: "#AD7535", light: "#D09A55", dark: "#7A4F1E" },
        cream: "#F5F0E8",
        dark: "#080808",
      },
      fontFamily: {
        serif: ["var(--font-cinzel)", "Georgia", "serif"],
        display: ["var(--font-cinzel-decorative)", "var(--font-cinzel)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        garamond: ["var(--font-cormorant)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
