import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchOpenCaddiePlayerCount } from "@/lib/open-caddie-player-count";

function mockFetch(respond: () => Promise<Response>) {
  const fetchMock = vi.fn<typeof fetch>(respond);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("fetchOpenCaddiePlayerCount", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each([42, 0])("returns a valid count of %i", async (players) => {
    mockFetch(async () => Response.json({ players }));

    expect(await fetchOpenCaddiePlayerCount()).toBe(players);
  });

  it("requests the stats endpoint with a 1-day revalidate and a 5 s timeout", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    const fetchMock = mockFetch(async () => Response.json({ players: 42 }));

    await fetchOpenCaddiePlayerCount();

    expect(timeout).toHaveBeenCalledWith(5000);
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith("https://opencaddie.app/api/stats", {
      next: { revalidate: 86400 },
      signal: timeout.mock.results[0].value,
    });
  });

  it.each([
    ["a missing count", {}],
    ["a string count", { players: "42" }],
    ["a negative count", { players: -1 }],
    ["a fractional count", { players: 1.5 }],
    ["a null count", { players: null }],
    ["a null body", null],
  ])("returns null for %s", async (_, body) => {
    mockFetch(async () => Response.json(body));

    expect(await fetchOpenCaddiePlayerCount()).toBeNull();
  });

  it("returns null for a body that is not JSON", async () => {
    mockFetch(async () => new Response("<!doctype html>"));

    expect(await fetchOpenCaddiePlayerCount()).toBeNull();
  });

  it("returns null for a non-OK response", async () => {
    mockFetch(async () => Response.json({ players: 42 }, { status: 429 }));

    expect(await fetchOpenCaddiePlayerCount()).toBeNull();
  });

  it("returns null when fetch throws", async () => {
    mockFetch(async () => {
      throw new TypeError("fetch failed");
    });

    expect(await fetchOpenCaddiePlayerCount()).toBeNull();
  });
});
