import data from "@/data/communities.json"
import { mapPercent } from "@/lib/projection"
import { site } from "@/lib/site"

/**
 * The communities on the map, from data/communities.json. One pin each, in file order.
 * The first is Local AI Italia: the splash opens on its pin and narrow screens centre on it.
 * The build stops here if an entry is malformed, so a hand edit can't ship a broken map.
 */
export type Community = {
  /** Full name, as the community writes it. */
  name: string
  /** Short tag shown in gold before the name, on that community's map label only. Optional. */
  short?: string
  /** City of the pin. Leave it out for a nationwide community. */
  city?: string
  /** ISO 3166-1 alpha-2 country code, upper case: picks the flag. */
  country: string
  /** Where the pin goes, in degrees. */
  lat: number
  lon: number
  /** Where people join: Telegram, Discord or the community's site. https only. */
  link: string
}

export type Pin = Community & {
  id: string
  /** Position on the map image, in % of its width and height. */
  x: number
  y: number
  /** Words of the label's button, from the kind of link. */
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
