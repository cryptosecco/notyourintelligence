import { site } from "@/lib/site"

/** Placeholder home. Replace this markup and app/globals.css. The copy lives in lib/site.ts. */

export default function HomePage() {
  return (
    <>
      <main id="content">
        <p className="kicker">{site.organization}</p>
        <h1>{site.motto}</h1>
        <p>{site.summary}</p>
        <p>
          <a className="cta" href={site.telegram.href}>
            {site.telegram.label}
          </a>
        </p>
      </main>
      <footer>
        <nav aria-label="Elsewhere">
          <ul>
            {site.elsewhere.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="/index.md">Markdown version of this page</a>
            </li>
          </ul>
        </nav>
      </footer>
    </>
  )
}
