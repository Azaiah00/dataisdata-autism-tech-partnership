import type { Config } from "tailwindcss";

// Tailwind theme for DataIsData — innovation & transformation connectors.
// Visual motif: brokered lattice (nodes + links), not data streams.
// Palette: polished hardware — graphite canvas, silver detailing, teal/gold accents.
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core dark canvas + metallic detailing.
        graphite: "#14202E", // deep dark background (default canvas)
        charcoal: "#233140", // raised surfaces / cards
        platinum: "#C8CED6", // the "silver" detailing
        mist: "#EEF1F5", // near-white text on dark
        ink: "#16263B", // deep ink for borders/shadows
        // Light accents that act like teal/gold light on polished hardware.
        teal: "#0E9AA3", // CTAs and links
        gold: "#E0A82E", // neurodiversity / CNIC highlight (used sparingly)
      },
      fontFamily: {
        // Map the next/font CSS variables to Tailwind families.
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      // Big editorial type scale for display headlines.
      fontSize: {
        display: ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        hero: ["clamp(2.25rem, 5vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
      },
      backgroundImage: {
        // Platinum -> teal gradient reused by the scroll-progress bar.
        "progress-grad": "linear-gradient(90deg, #C8CED6 0%, #0E9AA3 100%)",
      },
      keyframes: {
        // Subtle metallic shimmer for silver text/borders.
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
