import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: "#0C1115",
          text: "#A0B4C1",
          accent: "#4A9EFF",
          success: "#50FA7B",
          error: "#FF5555",
          warning: "#FFB86C",
          muted: "#6272A4"
        }
      },
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"]
      },
      keyframes: {
        typing: {
          "0%": { width: "0" },
          "100%": { width: "100%" }
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" }
        }
      },
      animation: {
        typing: "typing 2s steps(20, end)",
        cursor: "blink 1s step-end infinite"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
} satisfies Config;