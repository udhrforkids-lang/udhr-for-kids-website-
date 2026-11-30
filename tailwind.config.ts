import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { orange: "#FF8A1F", sun: "#FFD93D", pink: "#FF6FB1", sky: "#5CE1E6", lime: "#BFFF6B", cream: "#FFF6E0", ink: "#2B1A12", red: "#FF2D55" },
    fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
