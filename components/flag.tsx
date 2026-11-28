import type { ReactNode } from "react"

/**
 * Country flags for the map's labels, drawn as SVG in a 3:2 box (Italy's own proportions).
 * SVG, not emoji: Windows has no flag emoji and shows two letters instead.
 * Simple flags only: stripes, Nordic crosses and a few others. Any other country shows its ISO code
 * in a small box. To add one, add its drawing to FLAGS. Colours are the official ones where they exist.
 */

type Stripes = { stripes: "v" | "h"; colors: string[]; weights?: number[] }
type Cross = { cross: string; field: string; inner?: string }
type Drawing = Stripes | Cross | { draw: () => ReactNode }

const FLAGS: Record<string, Drawing> = {
  IT: { stripes: "v", colors: ["#009246", "#f1f2f1", "#ce2b37"] },
  FR: { stripes: "v", colors: ["#000091", "#ffffff", "#e1000f"] },
  BE: { stripes: "v", colors: ["#2d2926", "#fdda24", "#ef3340"] },
  IE: { stripes: "v", colors: ["#169b62", "#ffffff", "#ff883e"] },
  RO: { stripes: "v", colors: ["#002b7f", "#fcd116", "#ce1126"] },
  DE: { stripes: "h", colors: ["#000000", "#dd0000", "#ffce00"] },
  NL: { stripes: "h", colors: ["#ae1c28", "#ffffff", "#21468b"] },
  AT: { stripes: "h", colors: ["#c8102e", "#ffffff", "#c8102e"] },
  HU: { stripes: "h", colors: ["#ce2939", "#ffffff", "#477050"] },
  BG: { stripes: "h", colors: ["#ffffff", "#00966e", "#d62612"] },
  LU: { stripes: "h", colors: ["#ea141d", "#ffffff", "#51adda"] },
  EE: { stripes: "h", colors: ["#0072ce", "#000000", "#ffffff"] },
  LT: { stripes: "h", colors: ["#fdb913", "#006a44", "#c1272d"] },
  ES: { stripes: "h", colors: ["#aa151b", "#f1bf00", "#aa151b"], weights: [1, 2, 1] },
  PL: { stripes: "h", colors: ["#ffffff", "#dc143c"] },
  UA: { stripes: "h", colors: ["#0057b7", "#ffd700"] },
  SE: { field: "#006aa7", cross: "#fecc00" },
  DK: { field: "#c8102e", cross: "#ffffff" },
  FI: { field: "#ffffff", cross: "#002f6c" },
  NO: { field: "#ba0c2f", cross: "#ffffff", inner: "#00205b" },
  IS: { field: "#02529c", cross: "#ffffff", inner: "#dc1e35" },
  CH: {
    draw: () => (
      <>
        <rect width="3" height="2" fill="#da291c" />
        <path d="M1.3 .4h.4v.4h.4v.4h-.4v.4h-.4v-.4H.9v-.4h.4z" fill="#ffffff" />
      </>
    ),
  },
  JP: {
    draw: () => (
      <>
        <rect width="3" height="2" fill="#ffffff" />
        <circle cx="1.5" cy="1" r=".6" fill="#bc002d" />
      </>
    ),
  },
}

function drawStripes({ stripes, colors, weights }: Stripes) {
  const w = weights ?? colors.map(() => 1)
  const total = w.reduce((a, b) => a + b, 0)
  const length = stripes === "v" ? 3 : 2
  let at = 0
  // Each band runs a hair into the next, which paints over it: no seam at any zoom.
  return colors.map((color, i) => {
    const size = (w[i] / total) * length
    const start = at
    at += size
    const run = i < colors.length - 1 ? size + 0.02 : size
    return stripes === "v" ? (
      <rect key={i} x={start} width={run} height="2" fill={color} />
    ) : (
      <rect key={i} y={start} width="3" height={run} fill={color} />
    )
  })
}

function drawCross({ field, cross, inner }: Cross) {
  // Nordic cross: the upright sits towards the hoist.
  return (
    <>
      <rect width="3" height="2" fill={field} />
      <rect x=".8" width=".4" height="2" fill={cross} />
      <rect y=".8" width="3" height=".4" fill={cross} />
      {inner ? (
        <>
          <rect x=".9" width=".2" height="2" fill={inner} />
          <rect y=".9" width="3" height=".2" fill={inner} />
        </>
      ) : null}
    </>
  )
}

export function Flag({ country }: { country: string }) {
  const drawing = FLAGS[country]
  if (!drawing) {
    return (
      <span className="flag flag-code" aria-hidden="true">
        {country}
      </span>
    )
  }
  return (
    <svg className="flag" viewBox="0 0 3 2" width="27" height="18" aria-hidden="true" focusable="false">
      {"stripes" in drawing ? drawStripes(drawing) : "cross" in drawing ? drawCross(drawing) : drawing.draw()}
    </svg>
  )
}
