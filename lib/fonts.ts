import localFont from "next/font/local"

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
