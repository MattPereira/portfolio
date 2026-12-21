export async function fetchOpenCaddiePlayerCount(): Promise<number | null> {
  try {
    const response = await fetch("https://opencaddie.app/api/stats", {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const { players }: { players?: unknown } = await response.json();
    return isPlayerCount(players) ? players : null;
  } catch {
    return null;
  }
}

function isPlayerCount(value: unknown): value is number {
  return Number.isSafeInteger(value) && Number(value) >= 0;
}
