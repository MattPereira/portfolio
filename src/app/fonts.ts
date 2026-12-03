import localFont from "next/font/local";
import { DM_Sans, Didact_Gothic, JetBrains_Mono } from "next/font/google";

/** Display typeface. Self-hosted: the WOFF2 lives in the repo, not on a font CDN. */
export const cubano = localFont({
  src: "./fonts/Cubano.woff2",
  variable: "--font-cubano",
  display: "swap",
  weight: "400",
  style: "normal",
  adjustFontFallback: "Arial",
  fallback: ["system-ui", "arial"],
});

export const didactGothic = Didact_Gothic({
  variable: "--font-didact-gothic",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// PROTOTYPE (#18): aihero.dev type stack.

export const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});
