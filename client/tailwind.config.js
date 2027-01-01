/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FFFBF5",
        linen: "#F7EFE4",
        ink: "#171A3B",
        indigoDeep: "#1E2252",
        marigold: "#F59E0B",
        saffron: "#FFB703",
        coral: "#EF5B3B",
        sage: "#10B981",
      },
      fontFamily: {
        display: ['"Outfit"', "sans-serif"],
        serifAccent: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -18px rgba(23, 26, 59, 0.14)",
        glowAmber: "0 14px 36px -10px rgba(245, 158, 11, 0.42)",
        glowCoral: "0 14px 36px -10px rgba(239, 91, 59, 0.36)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(2deg)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        floatSlow: "floatSlow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
