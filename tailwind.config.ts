import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#13547a",
        deep: "#0c3a55",
        mint: "#80d0c7",
        mist: "#f0f8ff",
        ink: "#10303f",
        muted: "#5b6c76",
        line: "#d6e6ee",
      },
      fontFamily: {
        head: ["var(--font-head)", "Segoe UI", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
