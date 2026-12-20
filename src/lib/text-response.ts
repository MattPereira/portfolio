/**
 * A UTF-8 text response for the llms.txt and Markdown Twin routes. `Vary: Accept` because `/` and the
 * Detail Pages are rewritten to these routes on `Accept: text/markdown`, so caches must key on Accept.
 */
export function textResponse(body: string, type: "text/plain" | "text/markdown"): Response {
  return new Response(body, { headers: { "Content-Type": `${type}; charset=utf-8`, Vary: "Accept" } });
}
