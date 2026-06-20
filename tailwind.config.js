/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        garnishii: {
          bg: "#14141A",
          cream: "#EFEDE7",
          muted: "#B4B2A9",
          green: "#6FA644",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      keyframes: {
        "soft-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        "slow-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(20px, -16px, 0) scale(1.05)" },
        },
      },
      animation: {
        "soft-bounce": "soft-bounce 1.8s ease-in-out infinite",
        "slow-drift": "slow-drift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
