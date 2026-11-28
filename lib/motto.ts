import { site } from "@/lib/site"

/**
 * The motto as a poster: four lines, each one stretched to the same width.
 * `em` is the line's advance width in em (Big Shoulders Display 900, uppercase), measured in the
 * browser; the page and the social card divide the block's width by it.
 * If the motto in lib/site.ts changes, measure the new lines and update this table.
 */
const lineWidths: Record<string, number> = {
  "Not your": 3.5539,
  "compute,": 3.767,
  "not your": 3.5539,
  "intelligence.": 5.2258,
}

export const LINE_HEIGHT = 0.88
/** Extra space after the line that ends with the comma, in that line's em: the pause between the halves. */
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

/** Height of the block per unit of width, so a layout can fit the block to a height as well. */
export const mottoRatio = mottoLines.reduce(
  (sum, line) => sum + (LINE_HEIGHT + (line.pause ? PAUSE : 0)) / line.em,
  0,
)
