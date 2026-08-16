import type { Config } from "tailwindcss";

/**
 * The "Designed by Touch" brand palette.
 * Use the named theme tokens `accent`, `ink`, `base` in components — never hardcode hex values.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Burnt orange primary accent
        accent: {
          DEFAULT: "#E8501F",
          light: "#F06A3E",
          dark: "#C43A0F",
        },
        // Near-black secondary / dark surfaces
        ink: {
          DEFAULT: "#1A1A1A",
          light: "#262626",
          dark: "#111111",
        },
        // White / off-white base
        base: {
          DEFAULT: "#FAFAF8",
          cream: "#F4F2EC",
        },
        line: "#E6E4DE",
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "Caveat", "cursive"],
      },
      maxWidth: {
        shell: "1280px",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        "spin-slow": "spin 14s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
      },
      boxShadow: {
        card: "0 12px 40px -12px rgba(26, 26, 26, 0.18)",
        "card-hover": "0 26px 60px -18px rgba(26, 26, 26, 0.32)",
      },
    },
  },
  plugins: [],
};

export default config;
