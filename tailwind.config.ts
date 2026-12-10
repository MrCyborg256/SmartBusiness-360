import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#101c35",
        blue: { 500: "#3978f6", 600: "#2865e8" }
      }
    }
  },
  plugins: []
};

export default config;
