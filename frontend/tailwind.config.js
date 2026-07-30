/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1F3A2E",
          light: "#2C4F3D",
          dark: "#152A20",
        },
        biscuit: {
          DEFAULT: "#E0A458",
          light: "#F1C98A",
          dark: "#C7883A",
        },
        blush: "#F2CFC2",
        cream: "#FBF6EE",
        ink: "#21201C",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Manrope", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
