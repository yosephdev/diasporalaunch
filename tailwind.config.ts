import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    "bg-diaspora-gold",
    "bg-continental-green",
    "bg-sankofa-red",
    "bg-sky-indigo",
    "text-diaspora-gold",
    "text-continental-green",
    "text-sankofa-red",
    "text-sky-indigo",
  ],
  theme: {
    extend: {
      colors: {
        // Brand — Primary
        "launch-black": "#0E0E10",
        "diaspora-gold": "#F4B400",
        "horizon-cream": "#FAF6EF",
        // Brand — Secondary
        "sankofa-red": "#D7263D",
        "continental-green": "#1E7F5C",
        "sky-indigo": "#4361EE",
        // Brand — Neutrals
        mist: "#E8E5DE",
        "stone-gray": "#7A7A7A",
        "slate-dark": "#2A2A2E",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        hero: ["clamp(2.75rem, 6vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "h1": ["clamp(2.25rem, 4.5vw, 3.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "h2": ["clamp(1.875rem, 3vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "h3": ["clamp(1.375rem, 2vw, 1.75rem)", { lineHeight: "1.25" }],
      },
      maxWidth: {
        prose: "70ch",
        container: "1200px",
      },
      borderRadius: {
        brand: "16px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
