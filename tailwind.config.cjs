/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(13, 56, 44, 0.14)",
        glow: "0 0 60px rgba(116, 151, 89, 0.25)"
      },
      backgroundImage: {
        "leaf-radial": "radial-gradient(circle at 20% 20%, rgba(189, 202, 165, .35), transparent 32%), radial-gradient(circle at 85% 10%, rgba(20, 91, 69, .16), transparent 28%)"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};
