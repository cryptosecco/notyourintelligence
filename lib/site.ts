/**
 * Single source for the page copy, the metadata and the machine-readable files.
 * The Telegram slug is Local_AI_Itlia, as published. Do not "correct" it.
 */
export const site = {
  name: "Not Your Intelligence",
  organization: "Local AI Italia",
  shortName: "LAI",
  motto: "Not your compute, not your intelligence.",
  description:
    "Local AI Italia (LAI) is the Italian community for people who run AI on their own hardware. Not your compute, not your intelligence.",
  summary:
    "Local AI Italia (LAI) is the Italian community for people who run AI on their own hardware.",
  url: "https://notyourintelligence.dev",
  locale: "en_US",
  language: "en",
  updated: "2026-11-28",
  telegram: {
    href: "https://t.me/Local_AI_Itlia",
    label: "Join Local AI Italia on Telegram",
  },
  /** Words of the home's button and of the map splash. Interface only: not in the Markdown or llms.txt. */
  join: {
    cta: "Join local AI community",
    title: "Join Local AI Italia",
    hintPointer: "Point at the pin on Italy. Click it to open the Telegram group.",
    hintTouch: "Tap the pin on Italy, then tap Join on Telegram.",
    pinName: "Local AI Italia",
    pinAction: "Join on Telegram",
    fallback: "Or open",
    close: "Close",
  },
  elsewhere: [
    { href: "https://stocasticparrot.ai/en", label: "Stocastic Parrot" },
    { href: "https://x.com/ilseccoz", label: "Danilo on X" },
    {
      href: "https://www.linkedin.com/in/danilo-giudice",
      label: "Danilo on LinkedIn",
    },
  ],
} as const

export const title = `${site.name} — ${site.organization}`
