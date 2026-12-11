/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: "#24272C",
        ink: "#14171B",
        accent: "#00d7da",
        brand: "#00D8DE",
        navy: "#020B1A",
        "accent-deep": "#007477",
        "accent-light": "#8FCBFF",
        mist: "#F2F3F5",
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ["var(--font-figtree)", "sans-serif"],
        sans: ["var(--font-figtree)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        rise: "rise 600ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      letterSpacing: {
        wordmark: "0.08em",
      },
    },
  },
  plugins: [],
};
