import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#C1121F",
          dark: "#8F0E18",
          soft: "#FDECEF"
        },
        ink: "#18181B",
        mist: "#F6F6F7",
        steel: "#6B7280"
      },
      boxShadow: {
        panel: "0 18px 45px rgba(17, 24, 39, 0.08)",
        glow: "0 20px 60px rgba(193, 18, 31, 0.16)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      fontFamily: {
        sans: ["Avenir Next", "Segoe UI", "Helvetica Neue", "sans-serif"]
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(193, 18, 31, 0.14), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.95), rgba(246,246,247,0.92))"
      }
    }
  },
  plugins: []
};

export default config;
