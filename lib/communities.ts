import data from "@/data/communities.json"
import { mapPercent } from "@/lib/projection"
import { site } from "@/lib/site"

export type Community = {
  name: string
  short?: string
  city?: string
  country: string
  lat: number
  lon: number
  link: string
}

export type Pin = Community & {
  id: string
  x: number
  y: number
  action: string
}

function fail(index: number, message: string): never {
  throw new Error(`data/communities.json, entry ${index + 1}: ${message}`)
}

function validate(entry: Record<string, unknown>, index: number): Community {
  const text = (key: string, required: boolean) => {
    const value = entry[key]
    if (value === undefined && !required) return undefined
    if (typeof value !== "string" || value.trim() === "") fail(index, `"${key}" must be a non-empty string`)
    return value.trim()
  }
  const name = text("name", true)!
  const short = text("short", false)
  const city = text("city", false)
  const country = text("country", true)!
  if (!/^[A-Z]{2}$/.test(country)) fail(index, `"country" must be a two-letter upper-case ISO code, not "${country}"`)
  const { lat, lon } = entry
  if (typeof lat !== "number" || lat < -60 || lat > 84) fail(index, `"lat" must be a number between -60 and 84 (the map's band)`)
  if (typeof lon !== "number" || lon < -180 || lon > 180) fail(index, `"lon" must be a number between -180 and 180`)
  const link = text("link", true)!
  let url: URL
  try {
    url = new URL(link)
  } catch {
    fail(index, `"link" is not a URL: "${link}"`)
  }
  if (url.protocol !== "https:") fail(index, `"link" must start with https://`)
  const known = new Set(["name", "short", "city", "country", "lat", "lon", "link"])
  for (const key of Object.keys(entry)) if (!known.has(key)) fail(index, `unknown field "${key}"`)
  return { name, short, city, country, lat, lon, link }
}

function actionFor(link: string): string {
  const host = new URL(link).hostname.replace(/^www\./, "")
  if (host === "t.me" || host === "telegram.me") return site.join.actions.telegram
  if (host === "discord.gg" || host === "discord.com") return site.join.actions.discord
  return site.join.actions.web
}

const slug = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")

if (!Array.isArray(data) || data.length === 0) throw new Error("data/communities.json must be a non-empty array")

export const communities: Pin[] = (data as Record<string, unknown>[]).map((entry, index) => {
  const community = validate(entry, index)
  return {
    ...community,
    id: `pin-${index}-${slug(community.name)}`,
    ...mapPercent(community.lon, community.lat),
    action: actionFor(community.link),
  }
})

if (communities[0].link !== site.telegram.href) {
  throw new Error("data/communities.json: the first entry must be Local AI Italia, with the Telegram link of lib/site.ts")
}
