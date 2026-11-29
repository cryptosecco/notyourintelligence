import { site } from "@/lib/site"

const pages = [
  { href: "/", label: "Home" },
  { href: site.manifesto.href, label: site.manifesto.label },
  { href: site.about.href, label: site.about.label },
]

export function SiteFooter({ here }: { here: string }) {
  return (
    <footer className="foot">
      <nav aria-label="Footer">
        <ul>
          {pages
            .filter((page) => page.href !== here)
            .map((page) => (
              <li key={page.href}>
                <a href={page.href}>{page.label}</a>
              </li>
            ))}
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
