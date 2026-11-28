import localFont from "next/font/local"

/**
 * Self-hosted from Google Fonts, latin subset, SIL Open Font License (assets/fonts/OFL-*.txt).
 * Big Shoulders at opsz 72 / wght 900 is the Display cut: condensed, industrial, made for big sizes.
 * Martian Mono carries the small technical labels, like silkscreen on a circuit board.
 */
export const display = localFont({
  src: "../assets/fonts/big-shoulders-display-900-latin.woff2",
  weight: "900",
  style: "normal",
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Arial",
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
})

export const mono = localFont({
  src: [
    { path: "../assets/fonts/martian-mono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/martian-mono-600-latin.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  adjustFontFallback: "Arial",
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
})
