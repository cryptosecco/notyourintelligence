import { manifestoMarkdown } from "@/lib/copy"
import { textResponse } from "@/lib/http"

export const dynamic = "force-static"

export function GET() {
  return textResponse(manifestoMarkdown(), "text/markdown; charset=utf-8")
}
