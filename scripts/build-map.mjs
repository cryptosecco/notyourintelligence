#!/usr/bin/env node
/**
 * Builds the world map for the "join" splash from Natural Earth data (public domain).
 *
 *   node scripts/build-map.mjs <ne_110m_land.geojson> <ne_110m_admin_0_countries.geojson>
 *
 * Source: https://github.com/nvkelso/natural-earth-vector (geojson/, commit ca96624, v5.1.2).
 * Writes assets/world-map.svg and lib/map.ts. No runtime dependency: the site only ships the output.
 *
 * Projection: Equal Earth (Šavrič, Patterson, Jenny 2018), central meridian 0.
 * Antarctica is left out so the map uses the screen for the inhabited land.
 * The pin sits on the area centroid of Italy's largest polygon (the mainland), from the data.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const [landPath, countriesPath] = process.argv.slice(2)
if (!landPath || !countriesPath) {
  console.error("usage: node scripts/build-map.mjs <ne_110m_land.geojson> <ne_110m_admin_0_countries.geojson>")
  process.exit(1)
}

const land = JSON.parse(readFileSync(landPath, "utf8"))
const countries = JSON.parse(readFileSync(countriesPath, "utf8"))

// Equal Earth, same constants as d3-geo's geoEqualEarthRaw.
const A1 = 1.340264
const A2 = -0.081106
const A3 = 0.000893
const A4 = 0.003796
const M = Math.sqrt(3) / 2
const XMAX = Math.PI / (M * A1)
const WIDTH = 1000
const SCALE = WIDTH / (2 * XMAX)

function project([lon, lat]) {
  const l = (lon * Math.PI) / 180
  const t = Math.asin(M * Math.sin((lat * Math.PI) / 180))
  const t2 = t * t
  const t6 = t2 * t2 * t2
  const x = (l * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)))
  const y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))
  return [WIDTH / 2 + x * SCALE, -y * SCALE]
}

const polygonsOf = (geometry) =>
  geometry.type === "Polygon" ? [geometry.coordinates] : geometry.type === "MultiPolygon" ? geometry.coordinates : []

const isAntarctic = (polygon) => polygon[0].every(([, lat]) => lat < -60)

// Shoelace area and centroid of a ring of [x, y] points.
function ringStats(ring) {
  let a = 0
  let cx = 0
  let cy = 0
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x0, y0] = ring[j]
    const [x1, y1] = ring[i]
    const f = x0 * y1 - x1 * y0
    a += f
    cx += (x0 + x1) * f
    cy += (y0 + y1) * f
  }
  a /= 2
  return { area: Math.abs(a), cx: cx / (6 * a), cy: cy / (6 * a) }
}

function inside([x, y], ring) {
  let hit = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit
  }
  return hit
}

const r1 = (n) => Math.round(n * 10) / 10
const num = (n) => {
  const s = r1(n).toFixed(1).replace(/\.0$/, "")
  return s === "-0" ? "0" : s
}

// Relative path data, one decimal, duplicate points dropped.
function ringPath(ring) {
  const pts = []
  for (const p of ring.map(project)) {
    const q = [r1(p[0]), r1(p[1])]
    const last = pts[pts.length - 1]
    if (!last || last[0] !== q[0] || last[1] !== q[1]) pts.push(q)
  }
  if (pts.length > 1) {
    const [f, l] = [pts[0], pts[pts.length - 1]]
    if (f[0] === l[0] && f[1] === l[1]) pts.pop()
  }
  if (pts.length < 3) return ""
  let d = `M${num(pts[0][0])} ${num(pts[0][1])}`
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0]
    const dy = pts[i][1] - pts[i - 1][1]
    d += `l${num(dx)} ${num(dy)}`
  }
  return d.replace(/ -/g, "-") + "z"
}

// Land, without Antarctica.
let minX = Infinity
let minY = Infinity
let maxX = -Infinity
let maxY = -Infinity
let landD = ""
for (const feature of land.features) {
  for (const polygon of polygonsOf(feature.geometry)) {
    if (isAntarctic(polygon)) continue
    for (const ring of polygon) {
      for (const p of ring) {
        const [x, y] = project(p)
        minX = Math.min(minX, x)
        maxX = Math.max(maxX, x)
        minY = Math.min(minY, y)
        maxY = Math.max(maxY, y)
      }
      landD += ringPath(ring)
    }
  }
}

// Italy, from the countries layer.
const italy = countries.features.find((f) => f.properties.ADM0_A3 === "ITA")
if (!italy) throw new Error("Italy (ADM0_A3 = ITA) not found in the countries file")
const italyPolygons = polygonsOf(italy.geometry)
const mainland = italyPolygons
  .map((polygon) => ({ polygon, ...ringStats(polygon[0].map(project)) }))
  .sort((a, b) => b.area - a.area)[0]
const pin = [mainland.cx, mainland.cy]
if (!inside(pin, mainland.polygon[0].map(project))) throw new Error("Italy centroid falls outside the mainland")
const geo = ringStats(mainland.polygon[0])
let italyD = ""
for (const polygon of italyPolygons) for (const ring of polygon) italyD += ringPath(ring)

// Graticule: meridians every 30°, parallels every 30°, inside the land's latitude band.
const latTop = 84
const latBottom = -58
let gratD = ""
for (let lon = -180; lon <= 180; lon += 30) {
  const line = []
  for (let lat = latBottom; lat <= latTop; lat += 2) line.push(project([lon, lat]))
  gratD += "M" + line.map(([x, y]) => `${num(x)} ${num(y)}`).join("L")
}
for (const lat of [-30, 0, 30, 60]) {
  const line = []
  for (let lon = -180; lon <= 180; lon += 3) line.push(project([lon, lat]))
  gratD += "M" + line.map(([x, y]) => `${num(x)} ${num(y)}`).join("L")
}

const pad = 6
const vb = {
  x: Math.floor(minX - pad),
  y: Math.floor(minY - pad),
  w: Math.ceil(maxX - minX + 2 * pad),
  h: Math.ceil(maxY - minY + 2 * pad),
}

// Colors: lib/palette in app/globals.css (OKLCH), as hex for the SVG file.
const color = {
  grid: "#2f6b45",
  land: "#296a3b",
  coast: "#4e925a",
  italy: "#3f8a50",
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" width="${vb.w}" height="${vb.h}">
<title>World map, Natural Earth 1:110m, Equal Earth projection</title>
<path d="${gratD}" fill="none" stroke="${color.grid}" stroke-width=".6" stroke-dasharray="1.5 3"/>
<path d="${landD}" fill="${color.land}" stroke="${color.coast}" stroke-width=".7" stroke-linejoin="round"/>
<path d="${italyD}" fill="${color.italy}" stroke="${color.coast}" stroke-width=".7" stroke-linejoin="round"/>
</svg>
`

writeFileSync(join(root, "assets/world-map.svg"), svg)

const pct = (v) => Math.round(v * 10000) / 100
const ts = `/**
 * Generated by scripts/build-map.mjs from Natural Earth 1:110m (public domain). Do not edit by hand.
 * The pin is the area centroid of Italy's mainland polygon (ADM0_A3 = ITA),
 * about ${geo.cx.toFixed(2)}° E, ${geo.cy.toFixed(2)}° N, projected with Equal Earth.
 */
export const worldMap = {
  /** viewBox width / height of assets/world-map.svg */
  aspect: ${(vb.w / vb.h).toFixed(4)},
  /** viewBox of assets/world-map.svg, in the units of lib/projection.ts (Equal Earth, ${WIDTH} wide) */
  viewBox: { x: ${vb.x}, y: ${vb.y}, width: ${vb.w}, height: ${vb.h} },
  italy: {
    /** pin position, in % of the map's width and height */
    x: ${pct((pin[0] - vb.x) / vb.w)},
    y: ${pct((pin[1] - vb.y) / vb.h)},
    lon: ${geo.cx.toFixed(3)},
    lat: ${geo.cy.toFixed(3)},
  },
} as const
`
writeFileSync(join(root, "lib/map.ts"), ts)

console.log(`viewBox ${vb.x} ${vb.y} ${vb.w} ${vb.h}, svg ${Buffer.byteLength(svg)} bytes`)
console.log(`Italy mainland centroid ${geo.cx.toFixed(3)}E ${geo.cy.toFixed(3)}N -> ${pct((pin[0] - vb.x) / vb.w)}% ${pct((pin[1] - vb.y) / vb.h)}%`)
console.log(`NE label point for Italy: ${italy.properties.LABEL_X}E ${italy.properties.LABEL_Y}N`)
