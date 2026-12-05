import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { runGithub } from "./github.ts";

const contentDir = fileURLToPath(new URL("./fixtures/content", import.meta.url));

interface FakeGitHub {
  /** Search results; filtered by the query's repo: qualifier when present. */
  prs?: object[];
  /** Nodes returned by `resource(url:)`, keyed by URL. */
  resources?: Record<string, object | null>;
  commits?: object[];
  readme?: { path: string; markdown: string };
  isPrivate?: boolean;
  issueCount?: number;
}

/** A stand-in for api.github.com that answers the requests the script makes, recording each one. */
function fakeGitHub(world: FakeGitHub = {}) {
  const requests: { url: string; query?: string; variables?: Record<string, unknown> }[] = [];
  const fetchMock = vi.fn(async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/graphql")) {
      const { query, variables } = JSON.parse(String(init?.body));
      requests.push({ url, query, variables });
      if (query.includes("search(")) {
        const repo = /repo:(\S+)/.exec(variables.q)?.[1];
        const nodes = (world.prs ?? []).filter(
          (pr) => !repo || (pr as { repository: { nameWithOwner: string } }).repository.nameWithOwner === repo,
        );
        return Response.json({
          data: { search: { issueCount: world.issueCount ?? nodes.length, pageInfo: { hasNextPage: false, endCursor: null }, nodes } },
        });
      }
      if (query.includes("history(")) {
        return Response.json({
          data: {
            repository: {
              defaultBranchRef: {
                target: { history: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: world.commits ?? [] } },
              },
            },
          },
        });
      }
      if (query.includes("resource(")) {
        const data: Record<string, unknown> = {};
        if (variables?.url) data.node = world.resources?.[variables.url] ?? null;
        for (const [, alias, resourceUrl] of query.matchAll(/(\w+): resource\(url: "([^"]+)"\)/g)) {
          data[alias] = world.resources?.[resourceUrl] ?? null;
        }
        return Response.json({ data });
      }
      if (query.includes("repository(")) {
        return Response.json({ data: { user: { id: "U_owner" }, repository: { isPrivate: world.isPrivate ?? false } } });
      }
      throw new Error(`Unexpected query: ${query}`);
    }
    requests.push({ url });
    const readme = /\/repos\/([^/]+\/[^/]+)\/readme$/.exec(new URL(url).pathname);
    if (readme && world.readme) {
      return Response.json({
        path: world.readme.path,
        download_url: `https://raw.githubusercontent.com/${readme[1]}/main/${world.readme.path}`,
        content: Buffer.from(world.readme.markdown).toString("base64"),
      });
    }
    return new Response("Not Found", { status: 404 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return requests;
}

function pr(repo: string, number: number, overrides: Record<string, unknown> = {}) {
  return {
    number,
    title: `PR ${number}`,
    url: `https://github.com/${repo}/pull/${number}`,
    bodyText: "Body",
    merged: true,
    mergedAt: "2024-07-02T00:00:00Z",
    createdAt: "2024-07-01T00:00:00Z",
    additions: 10,
    deletions: 5,
    repository: { nameWithOwner: repo, isPrivate: false },
    reviews: { totalCount: 1 },
    commits: { totalCount: 2 },
    closingIssuesReferences: { totalCount: 0 },
    files: { nodes: [{ path: "src/a.ts", additions: 10, deletions: 5 }] },
    ...overrides,
  };
}

beforeEach(() => vi.stubEnv("GITHUB_TOKEN", "test-token"));

function commit(oid: string, associatedPullRequests: object[] = [], overrides: Record<string, unknown> = {}) {
  return {
    oid,
    url: `https://github.com/o/app/commit/${oid}`,
    messageHeadline: `Commit ${oid}`,
    message: `Commit ${oid}\n\nDetails`,
    authoredDate: "2024-07-01T00:00:00Z",
    additions: 3,
    deletions: 1,
    associatedPullRequests: { nodes: associatedPullRequests },
    ...overrides,
  };
}

describe("project, new entry", () => {
  it("returns the Owner's PRs in the repo and only commits no merged Owner PR carries", async () => {
    const requests = fakeGitHub({
      readme: { path: "README.md", markdown: "# App" },
      prs: [pr("o/app", 7), pr("other/repo", 8)],
      commits: [
        commit("aaa", [], { messageHeadline: "Commit a…" }),
        commit("bbb", [{ merged: true, author: { login: "MattPereira" } }]),
        commit("ccc", [{ merged: false, author: { login: "MattPereira" } }]),
        commit("ddd", [{ merged: true, author: { login: "someone-else" } }]),
      ],
    });
    const result = await runGithub(["project", "o/app"], { contentDir });
    expect(requests.find(({ query }) => query?.includes("search("))?.variables?.q).toBe(
      "author:MattPereira type:pr repo:o/app",
    );
    expect(result).toMatchObject({ mode: "new", repo: "o/app", privateDropped: 0, prs: [{ number: 7 }] });
    expect((result as { commits: { sha: string }[] }).commits).toEqual([
      {
        sha: "aaa",
        title: "Commit aaa",
        url: "https://github.com/o/app/commit/aaa",
        authoredDate: "2024-07-01T00:00:00Z",
        additions: 3,
        deletions: 1,
        body: "Details",
      },
      expect.objectContaining({ sha: "ccc" }),
      expect.objectContaining({ sha: "ddd" }),
    ]);
  });

  it("refuses a private repo", async () => {
    fakeGitHub({ isPrivate: true, readme: { path: "README.md", markdown: "# App" } });
    await expect(runGithub(["project", "o/app"], { contentDir })).rejects.toThrow("private");
  });
});

const storedResources = {
  "https://github.com/acme/app/pull/1": {
    __typename: "PullRequest",
    title: "New title",
    mergedAt: "2024-09-10T00:00:00Z",
    createdAt: "2024-09-01T00:00:00Z",
    repository: { isPrivate: false },
  },
  "https://github.com/acme/app/commit/abc": {
    __typename: "Commit",
    // GitHub truncates long headlines; the title is the message's first line.
    messageHeadline: "Fix bu…",
    message: "Fix build\n\nDetails",
    authoredDate: "2024-10-01T00:00:00Z",
    repository: { isPrivate: true },
  },
  "https://github.com/acme/app": { __typename: "Repository", isPrivate: false },
};

describe("role, re-run", () => {
  it("reports each stored Code Artifact's current title, date and visibility", async () => {
    fakeGitHub({ resources: storedResources });
    const result = await runGithub(["role", "acme-rerun"], { contentDir });
    expect(result).toMatchObject({
      mode: "rerun",
      cutoff: "2024-10-01T00:00:00Z",
      stored: [
        {
          url: "https://github.com/acme/app/pull/1",
          title: "Old title",
          currentTitle: "New title",
          date: "2024-09-10T00:00:00Z",
          titleChanged: true,
          nowPrivate: false,
          missing: false,
        },
        { url: "https://github.com/acme/app/commit/abc", titleChanged: false, nowPrivate: true },
        { url: "https://github.com/acme/app", date: null, nowPrivate: false },
      ],
    });
  });

  it("returns PRs merged after the cutoff in the Role's repos, and only counts for other repos", async () => {
    const requests = fakeGitHub({
      resources: storedResources,
      prs: [
        pr("acme/app", 1, { mergedAt: "2024-09-10T00:00:00Z" }),
        pr("acme/app", 5, { mergedAt: "2024-12-01T00:00:00Z" }),
        pr("acme/new-repo", 6, { mergedAt: "2024-12-02T00:00:00Z" }),
        pr("acme/secret", 7, { mergedAt: "2024-12-03T00:00:00Z", repository: { nameWithOwner: "acme/secret", isPrivate: true } }),
      ],
    });
    const result = await runGithub(["role", "acme-rerun"], { contentDir });
    expect(requests.find(({ query }) => query?.includes("search("))?.variables?.q).toBe(
      "author:MattPereira type:pr is:merged merged:2024-10-01T00:00:00+00:00..2025-02-28",
    );
    expect(result).toMatchObject({
      privateDropped: 1,
      prs: [{ number: 5 }],
      otherRepos: [{ repo: "acme/new-repo", prs: 1, merged: 1 }],
    });
    expect((result as { prs: unknown[] }).prs).toHaveLength(1);
  });
});

describe("project, re-run", () => {
  it.each([["widget"], ["o/widget"]])("treats %s as a re-run of the existing entry", async (target) => {
    const requests = fakeGitHub({
      readme: { path: "README.md", markdown: "# Widget" },
      resources: {
        "https://github.com/o/widget/pull/1": {
          __typename: "PullRequest",
          title: "Init",
          mergedAt: "2024-05-01T00:00:00Z",
          createdAt: "2024-05-01T00:00:00Z",
          repository: { isPrivate: false },
        },
      },
      prs: [pr("o/widget", 2, { mergedAt: "2024-06-01T00:00:00Z" })],
      commits: [
        commit("old", [], { authoredDate: "2024-05-01T00:00:00Z" }),
        commit("new", [], { authoredDate: "2024-06-01T00:00:00Z" }),
      ],
    });
    const result = await runGithub(["project", target], { contentDir });
    expect(requests.find(({ query }) => query?.includes("search("))?.variables?.q).toMatch(
      /^author:MattPereira type:pr repo:o\/widget is:merged merged:2024-05-01T00:00:00\+00:00\.\.\d{4}-\d{2}-\d{2}$/,
    );
    expect(result).toMatchObject({
      mode: "rerun",
      slug: "widget",
      repo: "o/widget",
      cutoff: "2024-05-01T00:00:00Z",
      prs: [{ number: 2 }],
      commits: [{ sha: "new" }],
      stored: [{ url: "https://github.com/o/widget/pull/1", titleChanged: false }],
      hero: null,
    });
    expect((result as { commits: unknown[] }).commits).toHaveLength(1);
  });
});

describe("pr", () => {
  const url = "https://github.com/acme/app/pull/9";

  it("returns the full body and file list", async () => {
    fakeGitHub({
      resources: {
        [url]: {
          ...pr("acme/app", 9, { bodyText: "y".repeat(1000) }),
          __typename: "PullRequest",
          body: `## Summary\n${"y".repeat(1000)}`,
        },
      },
    });
    expect(await runGithub(["pr", url], { contentDir })).toMatchObject({
      number: 9,
      substantiveLines: 15,
      body: `## Summary\n${"y".repeat(1000)}`,
      files: [{ path: "src/a.ts", additions: 10, deletions: 5 }],
    });
  });

  it("refuses private and unknown PRs", async () => {
    fakeGitHub({
      resources: {
        [url]: { ...pr("acme/secret", 9, { repository: { nameWithOwner: "acme/secret", isPrivate: true } }), __typename: "PullRequest", body: "" },
      },
    });
    await expect(runGithub(["pr", url], { contentDir })).rejects.toThrow("private");
    await expect(runGithub(["pr", "https://github.com/acme/app/pull/404"], { contentDir })).rejects.toThrow("No PR");
  });
});

describe("failures", () => {
  it("reports HTTP failures with the status", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Bad credentials", { status: 401 })));
    await expect(runGithub(["role", "acme"], { contentDir })).rejects.toThrow("HTTP 401");
  });

  it("names the missing entry", async () => {
    fakeGitHub();
    await expect(runGithub(["role", "nobody"], { contentDir })).rejects.toThrow('slug "nobody"');
  });

  it("rejects unknown commands", async () => {
    await expect(runGithub(["issue", "x"], { contentDir })).rejects.toThrow("Usage");
  });
});

describe("role, new entry", () => {
  it("searches the Owner's PRs created within the Role's months, inclusive", async () => {
    const requests = fakeGitHub();
    await runGithub(["role", "acme"], { contentDir });
    const search = requests.find(({ query }) => query?.includes("search("));
    expect(search?.variables?.q).toBe("author:MattPereira type:pr created:2024-06-01..2024-08-31");
  });

  it("drops private PRs, summarises repos by PR count, and returns signals per PR", async () => {
    fakeGitHub({
      prs: [
        pr("acme/app", 1, {
          bodyText: "x".repeat(1000),
          additions: 5010,
          deletions: 5,
          files: {
            nodes: [
              { path: "src/a.ts", additions: 10, deletions: 5 },
              { path: "pnpm-lock.yaml", additions: 4000, deletions: 0 },
              { path: "packages/web/dist/index.js", additions: 1000, deletions: 0 },
            ],
          },
        }),
        pr("acme/app", 2, { merged: false, mergedAt: null }),
        pr("acme/sdk", 3),
        pr("acme/secret", 4, { repository: { nameWithOwner: "acme/secret", isPrivate: true } }),
      ],
    });
    const result = await runGithub(["role", "acme"], { contentDir });
    expect(result).toMatchObject({
      mode: "new",
      window: { from: "2024-06-01", to: "2024-08-31" },
      privateDropped: 1,
      repos: [
        { repo: "acme/app", prs: 2, merged: 1 },
        { repo: "acme/sdk", prs: 1, merged: 1 },
      ],
    });
    const prs = (result as { prs: Record<string, unknown>[] }).prs;
    expect(prs.map(({ url }) => url)).not.toContain("https://github.com/acme/secret/pull/4");
    expect(prs.find(({ number }) => number === 1)).toEqual({
      repo: "acme/app",
      number: 1,
      title: "PR 1",
      url: "https://github.com/acme/app/pull/1",
      merged: true,
      mergedAt: "2024-07-02T00:00:00Z",
      createdAt: "2024-07-01T00:00:00Z",
      substantiveLines: 15,
      reviews: 1,
      commits: 2,
      closingIssues: 0,
      body: `${"x".repeat(400)}…`,
    });
  });

  it("fails loudly past the search API's 1000-result cap", async () => {
    fakeGitHub({ prs: [pr("acme/app", 1)], issueCount: 1001 });
    await expect(runGithub(["role", "acme"], { contentDir })).rejects.toThrow("1000");
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("project Repo README", () => {
  it("returns the raw README and a Hero that skips badges and resolves relative paths", async () => {
    fakeGitHub({
      readme: {
        path: "docs/README.md",
        markdown: [
          "[![CI](https://github.com/o/app/actions/workflows/ci.yml/badge.svg)](x)",
          "![npm](https://img.shields.io/npm/v/app)",
          "![hero](./images/hero.png)",
          "![later](https://example.com/later.png)",
        ].join("\n"),
      },
    });
    const result = await runGithub(["project", "o/app"], { contentDir });
    expect(result).toMatchObject({
      mode: "new",
      repo: "o/app",
      readme: expect.stringContaining("![hero]"),
      hero: {
        light: "https://raw.githubusercontent.com/o/app/main/docs/images/hero.png",
        dark: "https://raw.githubusercontent.com/o/app/main/docs/images/hero.png",
      },
    });
  });

  it.each([
    [
      "a <picture> with a dark source",
      `<picture><source media="(prefers-color-scheme: dark)" srcset="img/dark.svg"><img src="img/light.svg" alt="logo"></picture>`,
    ],
    ["a #gh-dark-mode-only pair", "![a](img/dark.svg#gh-dark-mode-only)\n![b](img/light.svg#gh-light-mode-only)"],
  ])("returns both Hero variants from %s", async (_, markdown) => {
    fakeGitHub({ readme: { path: "README.md", markdown } });
    const result = await runGithub(["project", "o/app"], { contentDir });
    expect(result).toMatchObject({
      hero: {
        light: "https://raw.githubusercontent.com/o/app/main/img/light.svg",
        dark: "https://raw.githubusercontent.com/o/app/main/img/dark.svg",
      },
    });
  });

  it("returns no Hero when the README has only badges", async () => {
    fakeGitHub({ readme: { path: "README.md", markdown: "![npm](https://img.shields.io/npm/v/app)" } });
    expect(await runGithub(["project", "o/app"], { contentDir })).toMatchObject({ hero: null });
  });
});
