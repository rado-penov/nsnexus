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
        navy: {
          50:  "#e8edf3",
          100: "#c5d0de",
          200: "#9eb0c7",
          300: "#7790b0",
          400: "#5a789f",
          500: "#3d618e",
          600: "#2e5080",
          700: "#1e3a5f",
          800: "#132844",
          900: "#0b1b2e",
          950: "#060f1a",
        },
        gold: {
          300: "#f0c96a",
          400: "#e8b84a",
          500: "#d4a032",
          600: "#b8881e",
          700: "#9a700f",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
