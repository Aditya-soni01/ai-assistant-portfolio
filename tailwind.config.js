/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Two self-hosted families (see src/main.jsx): Plus Jakarta Sans for
      // text and headings, Fira Code for labels and code-style accents.
      fontFamily: {
        sans: ["Plus Jakarta Sans Variable", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Arial", "sans-serif"],
        display: ["Plus Jakarta Sans Variable", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Fira Code Variable", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
