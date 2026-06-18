// Central font setup using next/font/google.
// We self-host two families to echo the metallic wordmark:
//  - Cormorant Garamond: elegant serif for big editorial headlines
//  - Inter: clean sans-serif for body and UI text
// Each font exposes a CSS variable so Tailwind can reference it.
import { Cormorant_Garamond, Inter } from "next/font/google";

// Serif display face for headlines (the "wordmark" voice).
export const serifDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  // A range of weights so we can go from light editorial to bold.
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

// Sans-serif for everything functional (body copy, nav, buttons).
export const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
