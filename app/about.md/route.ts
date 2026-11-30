import { aboutMarkdown } from "@/lib/copy"
import { textResponse } from "@/lib/http"

export const dynamic = "force-static"

export function GET() {
  return textResponse(aboutMarkdown(), "text/markdown; charset=utf-8")
}
