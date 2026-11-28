import { iconResponse } from "@/lib/images"

export const dynamic = "force-static"

export function GET() {
  return iconResponse(512)
}
