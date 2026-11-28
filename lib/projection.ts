import { worldMap } from "@/lib/map"

/*
 * Equal Earth (Šavrič, Patterson, Jenny 2018), central meridian 0: the projection of assets/world-map.svg.
 * Same constants and scale as scripts/build-map.mjs, which draws the map. Change both or neither.
 */
const A1 = 1.340264
const A2 = -0.081106
const A3 = 0.000893
const A4 = 0.003796
const M = Math.sqrt(3) / 2
const XMAX = Math.PI / (M * A1)
const WIDTH = 1000
const SCALE = WIDTH / (2 * XMAX)

function project(lon: number, lat: number): [number, number] {
  const l = (lon * Math.PI) / 180
  const t = Math.asin(M * Math.sin((lat * Math.PI) / 180))
  const t2 = t * t
  const t6 = t2 * t2 * t2
  const x = (l * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)))
  const y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))
  return [WIDTH / 2 + x * SCALE, -y * SCALE]
}

/** A point's place on the map image, in % of its width and height. */
export function mapPercent(lon: number, lat: number) {
  const [x, y] = project(lon, lat)
  const { viewBox } = worldMap
  const round = (n: number) => Math.round(n * 100) / 100
  return { x: round(((x - viewBox.x) / viewBox.width) * 100), y: round(((y - viewBox.y) / viewBox.height) * 100) }
}

// The generated Italy pin and this projection must agree, or every pin is off. Not to the last digit:
// the generated pin is the centroid on the projected plane, its lat/lon the centroid on the sphere,
// and the two sit under half a pixel apart. A wrong constant moves the point much more than 0.1%.
const check = mapPercent(worldMap.italy.lon, worldMap.italy.lat)
if (Math.abs(check.x - worldMap.italy.x) > 0.1 || Math.abs(check.y - worldMap.italy.y) > 0.1) {
  throw new Error(
    `lib/projection.ts is out of step with scripts/build-map.mjs: Italy at ${check.x}%, ${check.y}% instead of ${worldMap.italy.x}%, ${worldMap.italy.y}%`,
  )
}
