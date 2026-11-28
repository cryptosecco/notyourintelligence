import { ImageResponse } from "next/og"

import { site } from "@/lib/site"

/** Placeholder mark and social card. Restyle this file when the visual identity is ready. */

export const cardSize = { width: 1200, height: 630 }
export const cardContentType = "image/png"
export const cardAlt = `${site.motto} ${site.organization}.`

export function iconResponse(size: number) {
  const label = size < 64 ? "N" : "NYI"
  const fontSize = size < 64 ? Math.round(size * 0.62) : Math.round(size * 0.28)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          color: "#ffffff",
          fontSize,
          fontWeight: 700,
        }}
      >
        {label}
      </div>
    ),
    { width: size, height: size },
  )
}

export function cardResponse() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#111111",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4 }}>
          LOCAL AI ITALIA
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.15,
            maxWidth: 1000,
          }}
        >
          {site.motto}
        </div>
        <div style={{ display: "flex", fontSize: 28 }}>notyourintelligence.dev</div>
      </div>
    ),
    { ...cardSize },
  )
}
