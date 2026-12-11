import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "Segoe UI",
          "Be Vietnam Pro",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        soft: "var(--soft)",
        line: "var(--border)",
        ink: {
          900: "var(--text)",
          700: "var(--text-2)",
          500: "var(--muted)",
          300: "var(--faint)",
        },
        brand: {
          50: "var(--brand-soft)",
          100: "var(--brand-soft)",
          500: "var(--brand)",
          600: "var(--brand-600)",
          700: "var(--brand-700)",
        },
      },
      boxShadow: {
        card: "0 2px 10px var(--shadow-card)",
        pop: "0 6px 18px var(--shadow-pop)",
      },
    },
  },
  plugins: [],
};

export default config;
