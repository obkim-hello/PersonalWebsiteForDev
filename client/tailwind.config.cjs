/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        github: {
          light: {
            bg: "#ffffff",
            surface: "#f6f8fa",
            border: "#d0d7de",
            text: "#24292f",
            textSecondary: "#656d76",
            accent: "#0969da",
            accentHover: "#0860ca",
            success: "#1a7f37",
            warning: "#9a6700",
            danger: "#cf222e",
            purple: "#8250df",
            orange: "#d97706",
          },
          dark: {
            bg: "#0d1117",
            surface: "#161b22",
            border: "#30363d",
            text: "#f0f6fc",
            textSecondary: "#8b949e",
            accent: "#58a6ff",
            accentHover: "#388bfd",
            success: "#3fb950",
            warning: "#d29922",
            danger: "#f85149",
            purple: "#a5a5ff",
            orange: "#ffa657",
          },
        },
      },
      fontFamily: {
        mono: [
          '"SFMono-Regular"',
          '"JetBrains Mono"',
          '"Fira Code"',
          "monospace",
        ],
        sans: [
          "-apple-system",
          '"BlinkMacSystemFont"',
          '"Segoe UI"',
          '"Noto Sans"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

