import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { lastKnownMergedPullRequests, lastKnownStars } from "@/content/last-known-github-counts";
import { projects } from "@/content/projects";
import { socials } from "@/content/site";
import { fetchMergedPullRequestCount, fetchStarCount } from "@/lib/github-counts";

vi.mock("next/cache", () => ({ unstable_cache: <T>(callback: T) => callback }));

const repo = "balancer/scaffold-balancer-v3";
const login = "MattPereira";

function mockFetch(respond: () => Promise<Response>) {
  const fetchMock = vi.fn<typeof fetch>(respond);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function sentHeaders(fetchMock: ReturnType<typeof mockFetch>) {
  return new Headers(fetchMock.mock.calls[0][1]?.headers);
}

beforeEach(() => {
  vi.stubEnv("GITHUB_TOKEN", undefined);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe.each([
  { name: "fetchStarCount", run: () => fetchStarCount(repo), body: { stargazers_count: 9001 }, lastKnown: lastKnownStars[repo] },
  {
    name: "fetchMergedPullRequestCount",
    run: () => fetchMergedPullRequestCount(login),
    body: { total_count: 9001, incomplete_results: false },
    lastKnown: lastKnownMergedPullRequests[login],
  },
])("$name", ({ run, body, lastKnown }) => {
  it("returns the live count", async () => {
    mockFetch(async () => Response.json(body));

    expect(await run()).toBe(9001);
  });

  it.each([
    ["rate limited", async () => Response.json(body, { status: 403 })],
    ["sent an unexpected body", async () => Response.json({})],
    ["sent a body that is not JSON", async () => new Response("<!doctype html>")],
    [
      "unreachable",
      async () => {
        throw new TypeError("fetch failed");
      },
    ],
  ])("returns the last known count and logs when GitHub is %s", async (_, respond) => {
    mockFetch(respond);

    expect(await run()).toBe(lastKnown);
    expect(console.error).toHaveBeenCalledOnce();
  });

  it("authenticates only when GITHUB_TOKEN is set", async () => {
    const anonymous = mockFetch(async () => Response.json(body));
    await run();
    expect(sentHeaders(anonymous).has("authorization")).toBe(false);

    vi.stubEnv("GITHUB_TOKEN", "test-token");
    const authenticated = mockFetch(async () => Response.json(body));
    await run();
    expect(sentHeaders(authenticated).get("authorization")).toBe("Bearer test-token");
  });
});

describe("last known counts", () => {
  it("returns null for a repo without one", async () => {
    mockFetch(async () => Response.json({}, { status: 403 }));

    expect(await fetchStarCount("someone/unlisted")).toBeNull();
  });

  it("returns the last known count when a search is incomplete", async () => {
    mockFetch(async () => Response.json({ total_count: 3, incomplete_results: true }));

    expect(await fetchMergedPullRequestCount(login)).toBe(lastKnownMergedPullRequests[login]);
  });

  it("covers every project that shows stars", () => {
    const missing = projects.filter((project) => project.showStars && !(project.repo in lastKnownStars));

    expect(missing.map(({ repo }) => repo)).toEqual([]);
  });

  it("covers the owner's GitHub login", () => {
    const github = socials.find(({ id }) => id === "github")!;

    expect(lastKnownMergedPullRequests).toHaveProperty(new URL(github.href).pathname.slice(1));
  });
});
