import { Fragment, type CSSProperties } from "react"

import { JoinSplash } from "@/components/join-splash"
import { worldMap } from "@/lib/map"
import { LINE_HEIGHT, PAUSE, mottoLines, mottoRatio } from "@/lib/motto"
import { site } from "@/lib/site"

const coordinates = `${worldMap.italy.lat.toFixed(2)}° N  ${worldMap.italy.lon.toFixed(2)}° E`

export default function HomePage() {
  return (
    <>
      <div className="poster">
        <header className="bar">
          <p className="mark">
            <span className="mark-tag">{site.shortName}</span>
            <span>{site.organization}</span>
          </p>
          <p className="coords" aria-hidden="true">
            <span className="fiducial" />
            {coordinates}
          </p>
        </header>

        <main id="content" className="hero">
          <div className="motto-box">
            <h1
              className="motto"
              style={{ "--k": mottoRatio.toFixed(4), "--lh": LINE_HEIGHT, "--pause": `${PAUSE}em` } as CSSProperties}
            >
              {mottoLines.map((line, index) => (
                <Fragment key={line.text}>
                  {index > 0 ? " " : null}
                  <span className={line.pause ? "line pause" : "line"} style={{ "--em": line.em } as CSSProperties}>
                    {line.text}
                  </span>
                </Fragment>
              ))}
            </h1>
          </div>

          <div className="aside">
            <p className="summary">{site.summary}</p>
            <JoinSplash />
          </div>
        </main>
      </div>

      <footer className="foot">
        <p className="foot-mark">
          <span className="mark-tag">{site.shortName}</span>
          <span>{site.organization}</span>
        </p>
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
