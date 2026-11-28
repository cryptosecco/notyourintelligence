import { site } from "@/lib/site"

export function pageMarkdown(): string {
  const elsewhere = site.elsewhere
    .map((link) => `- [${link.label}](${link.href})`)
    .join("\n")

  return `# ${site.name}

${site.motto}

${site.summary}

- [${site.telegram.label}](${site.telegram.href})

## Elsewhere

${elsewhere}
`
}

export function llmsTxt(): string {
  const elsewhere = site.elsewhere
    .map((link) => `- [${link.label}](${link.href})`)
    .join("\n")

  return `# ${site.name}

> ${site.description}

${site.organization} (${site.shortName}) is the Italian community for people who run AI locally, on their own hardware. This site is one page, in English. The words are in the HTML and do not depend on JavaScript.

## Page

- [${site.name}](${site.url}/index.md): home page, in Markdown
- [Full text](${site.url}/llms-full.txt): the same page in one file

## Community

- [${site.telegram.label}](${site.telegram.href})

## Elsewhere

${elsewhere}
`
}

export function llmsFull(): string {
  return `${llmsTxt()}---\n\n${pageMarkdown()}`
}

export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.organization,
        alternateName: site.shortName,
        url: site.url,
        slogan: site.motto,
        description: site.description,
        logo: `${site.url}/apple-icon`,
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
