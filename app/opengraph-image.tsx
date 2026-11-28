import { cardAlt, cardContentType, cardResponse, cardSize } from "@/lib/images"

export const alt = cardAlt
export const size = cardSize
export const contentType = cardContentType

export default function OpenGraphImage() {
  return cardResponse()
}
