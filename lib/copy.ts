import { site } from "@/lib/site"

export function pageMarkdown(): string {
  const elsewhere = site.elsewhere
    .map((link) => `- [${link.label}](${link.href})`)
    .join("\n")
  return `# ${site.name}

${site.motto}

${site.summary}

- [${site.telegram.label}](${site.telegram.href})
- [${site.manifesto.label}](${site.url}${site.manifesto.href})
- [${site.about.label}](${site.url}${site.about.href})

## Elsewhere

${elsewhere}
`
}

export function manifestoMarkdown(): string {
  const paragraphs = site.manifesto.paragraphs.join("\n\n")
  return `# ${site.manifesto.title}

${paragraphs}

${site.motto}

- [${site.manifesto.back}](${site.url}/)
`
}

export function aboutMarkdown(): string {
  const people = site.about.people
    .map(
      (person) =>
        `## ${person.name}\n\n- [${person.site.label}](${person.site.href})\n- [${person.x.label}](${person.x.href})`,
    )
    .join("\n\n")
  return `# ${site.about.title}

${people}

- [${site.manifesto.back}](${site.url}/)
`
}

export function llmsTxt(): string {
  const elsewhere = site.elsewhere
    .map((link) => `- [${link.label}](${link.href})`)
    .join("\n")
  return `# ${site.name}

> ${site.description}

${site.name} is a worldwide community for people who run AI locally, on their own hardware. This site is in English. The words are in the HTML and do not depend on JavaScript.

## Pages

- [${site.name}](${site.url}/index.md): home page, in Markdown
- [${site.manifesto.label}](${site.url}${site.manifesto.markdown}): ${site.manifesto.description}
- [${site.about.label}](${site.url}${site.about.markdown}): ${site.about.description}
- [Full text](${site.url}/llms-full.txt): the pages in one file

## Community

- [${site.telegram.label}](${site.telegram.href})

## Elsewhere

${elsewhere}
`
}

export function llmsFull(): string {
  return `${llmsTxt()}---\n\n${pageMarkdown()}\n\n---\n\n${manifestoMarkdown()}\n\n---\n\n${aboutMarkdown()}`
}

export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        slogan: site.motto,
        description: site.description,
        logo: `${site.url}/apple-icon`,
        areaServed: "Worldwide",
        sameAs: [site.telegram.href, site.url],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: site.url,
        description: site.description,
        inLanguage: site.language,
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  }
}
