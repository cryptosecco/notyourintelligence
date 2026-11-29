import type { Metadata } from "next"

import { SiteFooter } from "@/components/site-footer"
import { site } from "@/lib/site"

const pageTitle = site.manifesto.label
const socialTitle = `${pageTitle} — ${site.name}`
const cardAlt = `${site.motto} ${site.organization}.`

export const metadata: Metadata = {
  title: pageTitle,
  description: site.manifesto.description,
  alternates: {
    canonical: site.manifesto.href,
    types: {
      "text/markdown": site.manifesto.markdown,
    },
  },
  openGraph: {
    type: "website",
    url: site.manifesto.href,
    siteName: site.name,
    title: socialTitle,
    description: site.manifesto.description,
    locale: site.locale,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: cardAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: site.manifesto.description,
    creator: "@ilseccoz",
    images: [{ url: "/twitter-image", width: 1200, height: 630, alt: cardAlt }],
  },
}

export default function ManifestoPage() {
  return (
    <div className="screen">
      <main id="content" className="sheet">
        <h1>{site.manifesto.title}</h1>
        {site.manifesto.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="sheet-last">{site.motto}</p>
      </main>
      <SiteFooter page={{ href: "/", label: site.manifesto.back }} />
    </div>
  )
}
