import { llmsIndex } from "@/lib/llms-txt";

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(llmsIndex(), {
    // `/` with `Accept: text/markdown` is rewritten here, so caches must key on Accept.
    headers: { "Content-Type": "text/plain; charset=utf-8", Vary: "Accept" },
  });
}
