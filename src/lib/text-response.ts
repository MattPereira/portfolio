export function textResponse(body: string, type: "text/plain" | "text/markdown"): Response {
  return new Response(body, { headers: { "Content-Type": `${type}; charset=utf-8`, Vary: "Accept" } });
}
