import { llmsTxt } from "@/lib/copy"
import { textResponse } from "@/lib/http"

export const dynamic = "force-static"

export function GET() {
  return textResponse(llmsTxt(), "text/plain; charset=utf-8")
}
