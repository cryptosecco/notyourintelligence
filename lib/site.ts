/**
 * Single source for the page copy, the metadata and the machine-readable files.
 * The Telegram slug is Local_AI_Itlia, as published. Do not "correct" it.
 */
export const site = {
  name: "Not Your Intelligence",
  organization: "Local AI Italia",
  motto: "Not your compute, not your intelligence.",
  description:
    "Local AI Italia is the Italian community for people who run AI on their own hardware. Not your compute, not your intelligence.",
  summary:
    "Local AI Italia is the Italian community for people who run AI on their own hardware.",
  /** The home's line under the motto. Same meaning as summary, without the community's name. */
  lede: "The Italian community for people who run AI on their own hardware.",
  url: "https://notyourintelligence.dev",
  /** Public repository. Communities ask to join the map with its issue form. */
  repo: "https://github.com/cryptosecco/notyourintelligence",
  locale: "en_US",
  language: "en",
  updated: "2026-11-29",
  /** One screen on local AI. The home links here once, with the label below. */
  manifesto: {
    href: "/manifesto",
    markdown: "/manifesto.md",
    label: "Manifesto",
    back: "Home",
    title: "Not your compute",
    description:
      "The model runs on hardware you own. A rented API is a landlord. Weights you cannot turn off are not yours.",
    paragraphs: [
      "The model runs on hardware you own.",
      "A rented API is a landlord. They keep the log and the off switch.",
      "Weights you cannot turn off are not yours.",
    ],
  },
  telegram: {
    href: "https://t.me/Local_AI_Itlia",
    label: "Join Local AI Italia on Telegram",
  },
  /** Words of the home's button and of the map splash. Interface only: not in the Markdown or llms.txt. */
  join: {
    cta: "Join your Local AI community",
    title: "Join the movement",
    /** Two lines under the splash title. From the manifesto, not the community name. */
    lines: ["The model runs on hardware you own.", "Weights you cannot turn off are not yours."],
    hintPointer: "Point at the pin on Italy. Click it to open the Telegram group.",
    hintTouch: "Tap the pin on Italy, then tap Join on Telegram.",
    /** Words of a label's button, by the kind of link in data/communities.json. */
    actions: {
      telegram: "Join on Telegram",
      discord: "Join on Discord",
      web: "Visit website",
    },
    submit: "Submit your local AI community",
    fallback: "Or open",
    close: "Close",
  },
  /** Footer credits on the home and the manifesto. The page link is not a credit. */
  credits: [
    { href: "https://stocasticparrot.ai/en", label: "Powered by StocasticParrot.ai" },
    { href: "https://domslab.domenicogagliardi.com", label: "Domslab" },
    { href: "https://agentisallyouneed.dev", label: "agentisallyouneed.dev" },
  ],
  /** Links in the Markdown page and llms.txt. */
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
