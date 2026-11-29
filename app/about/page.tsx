import type { Metadata } from "next"

import { SiteFooter } from "@/components/site-footer"
import { site } from "@/lib/site"

const pageTitle = site.about.label
const socialTitle = `${pageTitle} — ${site.name}`
const cardAlt = `${site.motto} ${site.organization}.`

export const metadata: Metadata = {
  title: pageTitle,
  description: site.about.description,
  alternates: {
    canonical: site.about.href,
    types: {
      "text/markdown": site.about.markdown,
    },
  },
  openGraph: {
    type: "website",
    url: site.about.href,
    siteName: site.name,
    title: socialTitle,
    description: site.about.description,
    locale: site.locale,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: cardAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: site.about.description,
    creator: "@ilseccoz",
    images: [{ url: "/twitter-image", width: 1200, height: 630, alt: cardAlt }],
  },
}

export default function AboutPage() {
  return (
    <div className="screen">
      <main id="content" className="sheet">
        <h1>{site.about.title}</h1>
        <ul className="about-list">
          {site.about.entries.map((entry) => (
            <li key={entry.href}>
              <a href={entry.href}>
                <span className="about-name">{entry.label}</span>
                <span className="about-line">{entry.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter here={site.about.href} />
    </div>
  )
}
