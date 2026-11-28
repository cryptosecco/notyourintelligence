import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

const signal = "search=yes, ai-input=yes, ai-train=yes"

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ChatGPT-Agent",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Google-CloudVertexBot",
  "GoogleOther",
  "Applebot-Extended",
  "Amazonbot",
  "CCBot",
  "Bytespider",
  "Meta-ExternalAgent",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot",
  "Diffbot",
  "AI2Bot",
  "MistralAI-User",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        other: { "Content-Signal": signal },
      },
      {
        userAgent: aiCrawlers,
        allow: "/",
        other: { "Content-Signal": signal },
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
