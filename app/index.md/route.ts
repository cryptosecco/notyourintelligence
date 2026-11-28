import { pageMarkdown } from "@/lib/copy"
import { textResponse } from "@/lib/http"

export const dynamic = "force-static"

export function GET() {
  return textResponse(pageMarkdown(), "text/markdown; charset=utf-8")
}
