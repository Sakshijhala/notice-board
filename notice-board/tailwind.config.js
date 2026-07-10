/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        board: {
          bg: "#EEF1F6",     // cool institutional gray-blue backdrop
          navy: "#1E2A4A",   // masthead / primary text
          navyLight: "#33456F",
          paper: "#FFFFFF",
          line: "#D8DDE7",
          gold: "#B7862C",   // eyebrow / academic accent
        },
        urgent: {
          DEFAULT: "#B3261E",
          light: "#FBE9E7",
        },
        tag: {
          exam: "#7C3AED",
          event: "#0F766E",
          general: "#475569",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
