import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "2rem", lg: "3rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    },
    extend: {
      colors: {
        page: token("page"),
        surface: token("surface"),
        content: token("content"),
        muted: token("muted"),
        line: token("line"),
        coral: "#FF8A5C",
        ink: "#161314",
      },
    },
  },
  plugins: [],
};

export default config;
