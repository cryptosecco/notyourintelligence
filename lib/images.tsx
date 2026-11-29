import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import { LINE_HEIGHT, PAUSE, mottoLines, mottoRatio } from "@/lib/motto"
import { site } from "@/lib/site"

export const cardSize = { width: 1200, height: 630 }
export const cardContentType = "image/png"
export const cardAlt = `${site.motto} ${site.organization}.`

const color = {
  mask: "#0d4f2e",
  maskDeep: "#012f1c",
  ink: "#032113",
  silk: "#f4f4eb",
  silkDim: "#bed5c2",
  gold: "#f0c45e",
}

type ImageFont = { name: string; data: Buffer; weight: 500 | 900; style: "normal" }

let fontsLoading: Promise<ImageFont[]> | undefined

function loadFonts() {
  const dir = join(process.cwd(), "assets/fonts")
  fontsLoading ??= Promise.all([
    readFile(join(dir, "big-shoulders-display-900.ttf")),
    readFile(join(dir, "martian-mono-500.ttf")),
  ]).then(([display, mono]): ImageFont[] => [
    { name: "Display", data: display, weight: 900, style: "normal" },
    { name: "Mono", data: mono, weight: 500, style: "normal" },
  ])
  return fontsLoading
}

export function iconResponse(size: number) {
  const outer = Math.round(size * 0.62)
  const ring = Math.max(1, Math.round(size * 0.035))
  const pad = Math.round(outer * 0.56)
  const via = Math.max(2, Math.round(pad * 0.34))
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: color.mask,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: outer,
            height: outer,
            borderRadius: outer,
            border: `${ring}px solid ${color.gold}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: pad,
              height: pad,
              borderRadius: pad,
              background: color.gold,
            }}
          >
            <div
              style={{
                width: via,
                height: via,
                borderRadius: via,
                background: color.ink,
              }}
            />
          </div>
        </div>
      </div>
    ),
    { width: size, height: size },
  )
}

export async function cardResponse() {
  const fonts = await loadFonts()
  const pad = 60
  const blockWidth = Math.floor((cardSize.height - 2 * pad) / mottoRatio)
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: pad,
          background: color.mask,
          color: color.silk,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: blockWidth }}>
          {mottoLines.map((line) => {
            const fontSize = blockWidth / line.em
            return (
              <div
                key={line.text}
                style={{
                  display: "flex",
                  height: fontSize * LINE_HEIGHT,
                  marginBottom: line.pause ? fontSize * PAUSE : 0,
                  alignItems: "center",
                  fontFamily: "Display",
                  fontWeight: 900,
                  fontSize,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                {line.text.toUpperCase()}
              </div>
            )
          })}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontFamily: "Mono",
            fontSize: 26,
            color: color.silkDim,
          }}
        >
          <div
            style={{
              display: "flex",
              color: color.gold,
              fontFamily: "Display",
              fontWeight: 900,
              fontSize: 42,
              lineHeight: 1,
              letterSpacing: 1,
            }}
          >
            {site.organization.toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 18 }}>
            {site.about.people.map((person) => (
              <div key={person.name} style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                <div
                  style={{
                    display: "flex",
                    color: color.gold,
                    fontFamily: "Display",
                    fontWeight: 900,
                    fontSize: 40,
                    lineHeight: 1,
                  }}
                >
                  {person.name.toUpperCase()}
                </div>
                <div style={{ display: "flex", fontSize: 18 }}>{person.site.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                width: 30,
                height: 30,
                borderRadius: 15,
                background: color.gold,
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 0 5px ${color.mask}, 0 0 0 8px ${color.gold}`,
              }}
            >
              <div style={{ display: "flex", width: 9, height: 9, borderRadius: 5, background: color.ink }} />
            </div>
            <div style={{ display: "flex", marginLeft: 12 }}>notyourintelligence.dev</div>
          </div>
        </div>
      </div>
    ),
    { ...cardSize, fonts },
  )
}
