import { unstable_cache } from "next/cache";
import { lastKnownMergedPullRequests, lastKnownStars } from "@/content/last-known-github-counts";
import type { RepoName } from "@/content/types";

async function requestGithub(path: string): Promise<Record<string, unknown>> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    const remaining = response.headers.get("x-ratelimit-remaining") ?? "unknown";
    throw new Error(`GitHub responded ${response.status} for ${path} (rate limit remaining: ${remaining})`);
  }
  return response.json();
}

async function requestStarCount(repo: RepoName): Promise<number> {
  const { stargazers_count } = await requestGithub(`/repos/${repo}`);
  if (typeof stargazers_count !== "number") throw new Error(`GitHub sent no star count for ${repo}`);
  return stargazers_count;
}

async function requestMergedPullRequestCount(login: string): Promise<number> {
  const query = new URLSearchParams({ q: `is:pr is:merged is:public author:${login}`, per_page: "1" });
  const { total_count, incomplete_results } = await requestGithub(`/search/issues?${query}`);
  if (incomplete_results !== false || typeof total_count !== "number") {
    throw new Error(`GitHub sent no complete merged pull request count for ${login}`);
  }
  return total_count;
}

const cachedStarCount = unstable_cache(requestStarCount, ["github-star-count"], { revalidate: 3600 });
const cachedMergedPullRequestCount = unstable_cache(requestMergedPullRequestCount, ["github-merged-pull-request-count"], {
  revalidate: 3600,
});

async function withFallback(count: Promise<number>, lastKnown: number | undefined): Promise<number | null> {
  try {
    return await count;
  } catch (error) {
    console.error("GitHub count unavailable, using the last known value:", error);
    return lastKnown ?? null;
  }
}

export function fetchStarCount(repo: RepoName): Promise<number | null> {
  return withFallback(cachedStarCount(repo), lastKnownStars[repo]);
}

export function fetchMergedPullRequestCount(login: string): Promise<number | null> {
  return withFallback(cachedMergedPullRequestCount(login), lastKnownMergedPullRequests[login]);
}
