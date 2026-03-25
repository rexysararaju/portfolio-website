import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc",
        surface: "#ffffff",
        border: "#e2e8f0",
        primary: "#4f46e5",
        secondary: "#0891b2",
        "text-primary": "#1e293b",
        "text-secondary": "#64748b",
      },
    },
  },
  plugins: [],
};
export default config;
