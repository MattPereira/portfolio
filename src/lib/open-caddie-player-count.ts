export async function fetchOpenCaddiePlayerCount(): Promise<number | null> {
  try {
    const response = await fetch("https://opencaddie.app/players", {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    // The count is server-rendered in the badge directly after the Players heading.
    const html = await response.text();
    const badge = html.match(/<h2\b[^>]*>\s*Players\s*<\/h2>\s*<span\b[^>]*\bdata-slot="badge"[^>]*>\s*(\d+)\s*<\/span>/);
    return badge ? Number(badge[1]) : null;
  } catch {
    return null;
  }
}
