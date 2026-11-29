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
        <h1 className="about-title">{site.about.title}</h1>
        <ul className="about-list">
          {site.about.people.map((person) => (
            <li key={person.name}>
              <h2 className="about-person">{person.name}</h2>
              <a className="about-site" href={person.site.href}>
                <span className="about-name">{person.site.label}</span>
                <span className="about-line">{person.site.line}</span>
              </a>
              <a className="about-x" href={person.x.href} aria-label={person.x.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                  />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter here={site.about.href} />
    </div>
  )
}
