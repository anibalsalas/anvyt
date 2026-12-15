/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
    "./src/views/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tokens en src/app/globals.css (:root). Cambiar el color allí, no aquí.
        carbon: "rgb(var(--color-carbon) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        brand: "rgb(var(--color-brand) / <alpha-value>)",
        navy: "rgb(var(--color-navy) / <alpha-value>)",
        "accent-deep": "rgb(var(--color-accent-deep) / <alpha-value>)",
        "accent-light": "rgb(var(--color-accent-light) / <alpha-value>)",
        mist: "rgb(var(--color-mist) / <alpha-value>)",
        whatsapp: "rgb(var(--color-whatsapp) / <alpha-value>)",
        "whatsapp-hover": "rgb(var(--color-whatsapp-hover) / <alpha-value>)",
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
