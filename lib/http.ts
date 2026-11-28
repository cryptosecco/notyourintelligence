export function textResponse(
  body: string,
  contentType: string,
  extra?: Record<string, string>,
) {
  return new Response(body, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600, must-revalidate",
      ...extra,
    },
  })
}
