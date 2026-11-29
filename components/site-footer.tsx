import { site } from "@/lib/site"

/** Shared footer. `page` is the one in-site link (Manifesto on the home, Home on the manifesto). */
export function SiteFooter({ page }: { page: { href: string; label: string } }) {
  return (
    <footer className="foot">
      <nav aria-label="Footer">
        <ul>
          <li>
            <a href={page.href}>{page.label}</a>
          </li>
          {site.credits.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}
