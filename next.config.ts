import type { NextConfig } from "next"

import { site } from "./lib/site"

const isDev = process.env.NODE_ENV === "development"

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
].join("; ")

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Content-Signal",
    value: "search=yes, ai-input=yes, ai-train=yes",
  },
  { key: "tdm-reservation", value: "0" },
]

const describedBy = '</llms.txt>; rel="describedby"; type="text/plain"'

function markdownLink(path: string, relation: "alternate" | "canonical") {
  const type = relation === "alternate" ? '; type="text/markdown"' : ""
  return {
    key: "Link",
    value: `${describedBy}, <${path}>; rel="${relation}"${type}`,
  }
}

const agentFiles = ["/llms.txt", "/llms-full.txt", "/index.md", "/manifesto.md", "/about.md"]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/", headers: [markdownLink("/index.md", "alternate")] },
      { source: "/manifesto", headers: [markdownLink("/manifesto.md", "alternate")] },
      { source: "/about", headers: [markdownLink("/about.md", "alternate")] },
      ...agentFiles.map((source) => ({
        source,
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      })),
      {
        source: "/index.md",
        headers: [markdownLink(`${site.url}/`, "canonical")],
      },
      {
        source: "/manifesto.md",
        headers: [markdownLink(`${site.url}/manifesto`, "canonical")],
      },
      {
        source: "/about.md",
        headers: [markdownLink(`${site.url}/about`, "canonical")],
      },
    ]
  },
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon" }]
  },
}

export default nextConfig
