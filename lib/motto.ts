import { site } from "@/lib/site"

const lineWidths: Record<string, number> = {
  "Not your": 3.5539,
  "compute,": 3.767,
  "not your": 3.5539,
  "intelligence.": 5.2258,
}

export const LINE_HEIGHT = 0.88

export const PAUSE = 0.12

const words = site.motto.split(" ")

export const mottoLines = [words.slice(0, 2), words.slice(2, 3), words.slice(3, 5), words.slice(5)].map(
  (group) => {
    const text = group.join(" ")
    const em = lineWidths[text]
    if (!em) throw new Error(`No measured width for the motto line "${text}"`)
    return { text, em, pause: text.endsWith(",") }
  },
)

export const mottoRatio = mottoLines.reduce(
  (sum, line) => sum + (LINE_HEIGHT + (line.pause ? PAUSE : 0)) / line.em,
  0,
)
