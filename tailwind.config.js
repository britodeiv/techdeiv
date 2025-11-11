/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}"
  ],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9",
        secondary: "#0284c7",
        accent: "#2563eb",
        darkBg: "#0f172a",
        lightBg: "#f8fafc",
        textPrimary: "#f1f5f9",
        textSecondary: "#94a3b8"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        mono: ["Fira Code", "monospace"]
      },
      animation: {
        pulseSlow: "pulse 3s ease-in-out infinite"
      }
    }
  },
  plugins: [],
}
