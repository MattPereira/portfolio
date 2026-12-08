export async function fetchMergedPullRequestCount(login: string): Promise<number | null> {
  const url = new URL("https://api.github.com/search/issues");
  url.searchParams.set("q", `is:pr is:merged is:public author:${login}`);
  url.searchParams.set("per_page", "1");

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const { total_count, incomplete_results } = (await response.json()) as {
      total_count?: unknown;
      incomplete_results?: unknown;
    };
    return incomplete_results === false && typeof total_count === "number" ? total_count : null;
  } catch {
    return null;
  }
}
