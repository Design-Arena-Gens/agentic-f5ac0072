import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./styles/**/*.{css,scss}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#0c1026",
          500: "#1a2061",
          400: "#1f2a82"
        },
        neon: {
          green: "#00f5a0",
          blue: "#00c4ff",
          pink: "#ff4ecd",
          yellow: "#ffe600"
        }
      },
      fontFamily: {
        heading: ["'Rajdhani'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 30px rgba(0, 245, 160, 0.25)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at center, rgba(0, 196, 255, 0.15), transparent 70%)"
      }
    }
  },
  plugins: []
};

export default config;
