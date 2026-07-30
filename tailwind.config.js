/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0b0e1a",
        panel: "rgba(23, 26, 43, 0.6)",
        accent: "#6366f1",
        accent2: "#a855f7",
        muted: "#9ca3af",
      },
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
};
