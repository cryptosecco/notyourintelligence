export const site = {
  name: "Not Your Intelligence",
  organization: "Local AI Italia",
  motto: "Not your compute, not your intelligence.",
  description:
    "Local AI Italia is the Italian community for people who run AI on their own hardware. Not your compute, not your intelligence.",
  summary:
    "Local AI Italia is the Italian community for people who run AI on their own hardware.",
  lede: "The Italian community for people who run AI on their own hardware.",
  url: "https://notyourintelligence.dev",
  repo: "https://github.com/cryptosecco/notyourintelligence",
  locale: "en_US",
  language: "en",
  updated: "2026-11-29",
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
  about: {
    href: "/about",
    markdown: "/about.md",
    label: "About",
    title: "About",
    description: "Danilo, Stocastic Parrot. Domenico, Domslab.",
    people: [
      {
        name: "Danilo",
        site: {
          href: "https://stocasticparrot.ai/en",
          label: "Stocastic Parrot",
          line: "stocasticparrot.ai",
        },
        x: { href: "https://x.com/ilseccoz", label: "Danilo on X" },
      },
      {
        name: "Domenico",
        site: {
          href: "https://domslab.domenicogagliardi.com",
          label: "Domslab",
          line: "domslab.domenicogagliardi.com",
        },
        x: { href: "https://x.com/dom_gag_96", label: "Domenico on X" },
      },
    ],
  },
  telegram: {
    href: "https://t.me/Local_AI_Itlia",
    label: "Join Local AI Italia on Telegram",
  },
  join: {
    cta: "Join your Local AI community",
    title: "Join the movement",
    lines: ["The model runs on hardware you own.", "Weights you cannot turn off are not yours."],
    hintPointer: "Point at the pin on Italy. Click it to open the Telegram group.",
    hintTouch: "Tap the pin on Italy, then tap Join on Telegram.",
    actions: {
      telegram: "Join on Telegram",
      discord: "Join on Discord",
      web: "Visit website",
    },
    submit: "Submit your local AI community",
    fallback: "Or open",
    close: "Close",
  },
  credits: [{ href: "https://agentisallyouneed.dev", label: "agentisallyouneed.dev" }],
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
