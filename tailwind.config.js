/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#faf8f4",
          100: "#f3eee3",
          200: "#e6dcc6",
        },
        navy: {
          700: "#12324f",
          800: "#0d2740",
          900: "#091b2e",
        },
        gold: {
          400: "#e5be5a",
          500: "#c99a3c",
          600: "#a97f2b",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(9,27,46,0.06), 0 8px 24px rgba(9,27,46,0.08)",
      },
    },
  },
  plugins: [],
};
