import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page is not on Not Your Intelligence.",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main id="content">
      <h1>Page not found</h1>
      <p>
        <a className="cta" href="/">
          Back to Not Your Intelligence
        </a>
      </p>
    </main>
  )
}
