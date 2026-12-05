import { execFileSync } from "node:child_process";
import { readdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { socials } from "../src/content/site.ts";
import type { Project, RepoName, Role, YearMonth } from "../src/content/types.ts";

interface Options {
  /** Where `roles/<slug>.ts` and `projects/<slug>.ts` live. */
  contentDir: string;
}

const defaultOptions: Options = { contentDir: new URL("../src/content", import.meta.url).pathname };

function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8" }).trim();
  } catch {
    throw new Error("No GitHub token: set GITHUB_TOKEN or run `gh auth login`.");
  }
}

async function request(url: string, init: RequestInit = {}) {
  const response = await fetch(url, {
    ...init,
    headers: { Authorization: `Bearer ${token()}`, "User-Agent": "portfolio-detail-page", ...init.headers },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) {
    const limited = response.headers.get("x-ratelimit-remaining") === "0" || response.status === 429;
    throw new Error(`GitHub request failed: HTTP ${response.status}${limited ? " (rate limited)" : ""} for ${url}`);
  }
  return response;
}

async function graphql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await request("https://api.github.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const { data, errors } = await response.json();
  if (errors?.length) throw new Error(`GitHub GraphQL error: ${errors.map((e: { message: string }) => e.message).join("; ")}`);
  return data;
}

async function readme(repo: RepoName) {
  const response = await request(`https://api.github.com/repos/${repo}/readme`);
  const { content, download_url } = await response.json();
  return { markdown: Buffer.from(content, "base64").toString("utf8"), base: download_url as string };
}

const badge = /img\.shields\.io|badge\.fury\.io|badgen\.net|\/badge\.svg|\/actions\/workflows\//;

/** The README's first non-badge image; both variants when it is a light/dark pair. */
export function findHero(markdown: string, base: string) {
  const images: { light: string; dark?: string }[] = [];
  const pattern = /<picture>([\s\S]*?)<\/picture>|!\[[^\]]*\]\(\s*<?([^)\s>]+)>?[^)]*\)|<img\s[^>]*?src=["']([^"']+)["']/gi;
  for (const [, picture, markdownSrc, htmlSrc] of markdown.matchAll(pattern)) {
    if (picture) {
      const dark = /<source[^>]*prefers-color-scheme:\s*dark[^>]*srcset=["']([^"']+)["']|<source[^>]*srcset=["']([^"']+)["'][^>]*prefers-color-scheme:\s*dark/i.exec(picture);
      const light = /<img[^>]*src=["']([^"']+)["']/i.exec(picture)?.[1];
      if (light) images.push({ light, dark: dark?.[1] ?? dark?.[2] });
    } else {
      images.push({ light: markdownSrc ?? htmlSrc });
    }
  }
  const candidates = images.filter(({ light }) => !badge.test(light));
  const first = candidates[0];
  if (!first) return null;
  const resolve = (src: string) => {
    const url = new URL(src, base);
    url.hash = "";
    return url.href;
  };
  const mode = /#gh-(light|dark)-mode-only$/.exec(first.light)?.[1];
  if (mode) {
    const other = mode === "light" ? "dark" : "light";
    const pair = candidates.find(({ light }) => light.endsWith(`#gh-${other}-mode-only`));
    const variants = { [mode]: resolve(first.light), [other]: resolve(pair?.light ?? first.light) };
    return { light: variants.light, dark: variants.dark };
  }
  return { light: resolve(first.light), dark: resolve(first.dark ?? first.light) };
}

const ownerLogin = new URL(socials.find(({ id }) => id === "github")!.href).pathname.slice(1);

async function loadEntry<T extends Role | Project>(options: Options, collection: "roles" | "projects", slug: string) {
  const file = pathToFileURL(`${options.contentDir}/${collection}/${slug}.ts`).href;
  const exports: Record<string, T> = await import(file).catch(() => {
    throw new Error(`No ${collection} entry with slug "${slug}" in ${options.contentDir}.`);
  });
  const entry = Object.values(exports).find((value) => value?.slug === slug);
  if (!entry) throw new Error(`${file} exports no entry with slug "${slug}".`);
  return entry;
}

function firstDay(month: YearMonth) {
  return `${month}-01`;
}

function lastDay(month: YearMonth | null) {
  if (!month) return new Date().toISOString().slice(0, 10);
  const [year, monthNumber] = month.split("-").map(Number);
  return new Date(Date.UTC(year, monthNumber, 0)).toISOString().slice(0, 10);
}

interface Page<T> {
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
  nodes: T[];
}

interface PullRequestNode {
  number: number;
  title: string;
  url: string;
  bodyText: string;
  merged: boolean;
  mergedAt: string | null;
  createdAt: string;
  additions: number;
  deletions: number;
  repository: { nameWithOwner: RepoName; isPrivate: boolean };
  reviews: { totalCount: number };
  commits: { totalCount: number };
  closingIssuesReferences: { totalCount: number };
  files: { nodes: { path: string; additions: number; deletions: number }[] } | null;
}

const pullRequestFields = `number title url bodyText merged mergedAt createdAt additions deletions
  repository { nameWithOwner isPrivate } reviews { totalCount } commits { totalCount }
  closingIssuesReferences { totalCount } files(first: 100) { nodes { path additions deletions } }`;

async function searchPullRequests(q: string) {
  const nodes: PullRequestNode[] = [];
  let after: string | null = null;
  do {
    const { search }: { search: Page<PullRequestNode> & { issueCount: number } } = await graphql(
      `query($q: String!, $after: String) { search(query: $q, type: ISSUE, first: 50, after: $after) {
        issueCount pageInfo { hasNextPage endCursor } nodes { ... on PullRequest { ${pullRequestFields} } } } }`,
      { q, after },
    );
    if (search.issueCount > 1000) {
      throw new Error(`Search "${q}" matched ${search.issueCount} PRs; the search API returns at most 1000. Narrow the query.`);
    }
    nodes.push(...search.nodes);
    after = search.pageInfo.hasNextPage ? search.pageInfo.endCursor : null;
  } while (after);
  const publicNodes = nodes.filter((node) => !node.repository.isPrivate);
  return { prs: publicNodes, privateDropped: nodes.length - publicNodes.length };
}

const generated = /(^|\/)(pnpm-lock\.yaml|package-lock\.json|yarn\.lock|bun\.lockb?|Cargo\.lock|poetry\.lock|Gemfile\.lock|composer\.lock|go\.sum|deployedContracts\.ts)$|(^|\/)(dist|build|out|\.next|generated|__generated__|typechain-types)\/|\.min\.(js|css)$|\.map$|\.snap$/;

function truncate(text: string, length = 400) {
  return text.length > length ? `${text.slice(0, length)}…` : text;
}

function summarisePullRequest(node: PullRequestNode) {
  // Only the first 100 files are fetched, so generated files beyond them still count.
  const generatedLines = (node.files?.nodes ?? [])
    .filter(({ path }) => generated.test(path))
    .reduce((sum, { additions, deletions }) => sum + additions + deletions, 0);
  return {
    repo: node.repository.nameWithOwner,
    number: node.number,
    title: node.title,
    url: node.url,
    merged: node.merged,
    mergedAt: node.mergedAt,
    createdAt: node.createdAt,
    substantiveLines: node.additions + node.deletions - generatedLines,
    reviews: node.reviews.totalCount,
    commits: node.commits.totalCount,
    closingIssues: node.closingIssuesReferences.totalCount,
    body: truncate(node.bodyText),
  };
}

function repoSummary(prs: PullRequestNode[]) {
  const byRepo = new Map<RepoName, { repo: RepoName; prs: number; merged: number }>();
  for (const { repository, merged } of prs) {
    const entry = byRepo.get(repository.nameWithOwner) ?? { repo: repository.nameWithOwner, prs: 0, merged: 0 };
    entry.prs += 1;
    if (merged) entry.merged += 1;
    byRepo.set(repository.nameWithOwner, entry);
  }
  return [...byRepo.values()].sort((a, b) => b.prs - a.prs || a.repo.localeCompare(b.repo));
}

function newestFirst(a: { mergedAt: string | null; createdAt: string }, b: { mergedAt: string | null; createdAt: string }) {
  return (b.mergedAt ?? b.createdAt).localeCompare(a.mergedAt ?? a.createdAt);
}

type ResourceNode =
  | { __typename: "PullRequest"; title: string; mergedAt: string | null; createdAt: string; repository: { isPrivate: boolean } }
  | { __typename: "Commit"; message: string; authoredDate: string; repository: { isPrivate: boolean } }
  | { __typename: "Repository"; isPrivate: boolean };

/** Each stored Code Artifact as GitHub shows it now, for the cutoff and snapshot checks. */
async function storedArtifacts(entry: Role | Project) {
  const artifacts = (entry.detail?.highlights ?? []).flatMap(({ artifacts }) => artifacts);
  const results = [];
  for (let start = 0; start < artifacts.length; start += 50) {
    const chunk = artifacts.slice(start, start + 50);
    const fields = chunk.map(
      ({ url }, index) => `a${index}: resource(url: ${JSON.stringify(url)}) { __typename
        ... on PullRequest { title mergedAt createdAt repository { isPrivate } }
        ... on Commit { message authoredDate repository { isPrivate } }
        ... on Repository { isPrivate } }`,
    );
    const data = await graphql<Record<string, ResourceNode | null>>(`query { ${fields.join("\n")} }`);
    results.push(
      ...chunk.map((artifact, index) => {
        const node = data[`a${index}`];
        const currentTitle =
          node?.__typename === "PullRequest" ? node.title : node?.__typename === "Commit" ? commitTitle(node.message) : null;
        const date =
          node?.__typename === "PullRequest" ? (node.mergedAt ?? node.createdAt)
          : node?.__typename === "Commit" ? node.authoredDate
          : null;
        const isPrivate = node?.__typename === "Repository" ? node.isPrivate : node?.repository.isPrivate;
        return {
          kind: artifact.kind,
          url: artifact.url,
          title: artifact.title,
          currentTitle,
          date,
          titleChanged: currentTitle !== null && currentTitle !== artifact.title,
          nowPrivate: isPrivate === true,
          missing: node === null,
        };
      }),
    );
  }
  const dates = results.flatMap(({ date }) => (date ? [date] : []));
  if (!dates.length) throw new Error(`${entry.slug} has no dated Code Artifact to take a re-run cutoff from.`);
  return { stored: results, cutoff: dates.sort().at(-1)! };
}

/** A search qualifier for PRs merged after `cutoff` (an ISO timestamp) up to `to` (inclusive day). */
function mergedSince(cutoff: string, to: string) {
  return `is:merged merged:${cutoff.replace(/Z$/, "+00:00")}..${to}`;
}

async function role(slug: string, options: Options) {
  const entry = await loadEntry<Role>(options, "roles", slug);
  if (!entry.detail) {
    const range = { from: firstDay(entry.start), to: lastDay(entry.end) };
    const { prs, privateDropped } = await searchPullRequests(
      `author:${ownerLogin} type:pr created:${range.from}..${range.to}`,
    );
    return {
      mode: "new",
      slug,
      window: range,
      privateDropped,
      repos: repoSummary(prs),
      prs: prs.sort(newestFirst).map(summarisePullRequest),
    };
  }
  const { stored, cutoff } = await storedArtifacts(entry);
  const storedUrls = new Set(stored.map(({ url }) => url));
  const { prs, privateDropped } = await searchPullRequests(
    `author:${ownerLogin} type:pr ${mergedSince(cutoff, lastDay(entry.end))}`,
  );
  const fresh = prs.filter(({ mergedAt, url }) => mergedAt && mergedAt > cutoff && !storedUrls.has(url));
  const inRepos = (pr: PullRequestNode) => (entry.repos as string[]).includes(pr.repository.nameWithOwner);
  return {
    mode: "rerun",
    slug,
    cutoff,
    repos: entry.repos,
    privateDropped,
    stored,
    prs: fresh.filter(inRepos).sort(newestFirst).map(summarisePullRequest),
    otherRepos: repoSummary(fresh.filter((pr) => !inRepos(pr))),
  };
}

/** GitHub's `messageHeadline` truncates long titles with "…"; the first line is the whole title. */
function commitTitle(message: string) {
  return message.split("\n")[0].trim();
}

interface CommitNode {
  oid: string;
  url: string;
  message: string;
  authoredDate: string;
  additions: number;
  deletions: number;
  associatedPullRequests: { nodes: { merged: boolean; author: { login: string } | null }[] };
}

/** The Owner's commits on the default branch that no merged PR by the Owner carries. */
async function orphanCommits(repo: RepoName, ownerId: string, since?: string) {
  const [owner, name] = repo.split("/");
  const nodes: CommitNode[] = [];
  let after: string | null = null;
  do {
    const { repository }: { repository: { defaultBranchRef: { target: { history: Page<CommitNode> } } | null } } =
      await graphql(
      `query($owner: String!, $name: String!, $author: ID!, $since: GitTimestamp, $after: String) {
        repository(owner: $owner, name: $name) { defaultBranchRef { target { ... on Commit {
          history(author: { id: $author }, since: $since, first: 100, after: $after) {
            pageInfo { hasNextPage endCursor }
            nodes { oid url message authoredDate additions deletions
              associatedPullRequests(first: 5) { nodes { merged author { login } } } } } } } } } }`,
      { owner, name, author: ownerId, since, after },
    );
    const history: Page<CommitNode> | undefined = repository.defaultBranchRef?.target.history;
    if (!history) break;
    nodes.push(...history.nodes);
    after = history.pageInfo.hasNextPage ? history.pageInfo.endCursor : null;
  } while (after);
  return nodes
    .filter(({ associatedPullRequests }) =>
      !associatedPullRequests.nodes.some(({ merged, author }) => merged && author?.login === ownerLogin),
    )
    .map((node) => ({
      sha: node.oid,
      title: commitTitle(node.message),
      url: node.url,
      authoredDate: node.authoredDate,
      additions: node.additions,
      deletions: node.deletions,
      body: truncate(node.message.split("\n").slice(1).join("\n").trim()),
    }));
}

/** Fails unless the repo is public; returns the Owner's user id for commit history. */
async function publicRepo(repo: RepoName) {
  const [owner, name] = repo.split("/");
  const { user, repository } = await graphql<{ user: { id: string }; repository: { isPrivate: boolean } }>(
    `query($login: String!, $owner: String!, $name: String!) {
      user(login: $login) { id } repository(owner: $owner, name: $name) { isPrivate } }`,
    { login: ownerLogin, owner, name },
  );
  if (repository.isPrivate) throw new Error(`${repo} is private; a Project must be a public repo.`);
  return { ownerId: user.id };
}

async function projectEntry(target: string, options: Options) {
  if (!target.includes("/")) return loadEntry<Project>(options, "projects", target);
  const files = await readdir(`${options.contentDir}/projects`);
  for (const file of files.filter((name) => name.endsWith(".ts") && name !== "index.ts")) {
    const entry = await loadEntry<Project>(options, "projects", file.slice(0, -3)).catch(() => undefined);
    if (entry?.repo.toLowerCase() === target.toLowerCase()) return entry;
  }
  return undefined;
}

async function project(target: string, options: Options) {
  const entry = await projectEntry(target, options);
  const repo = entry?.repo ?? (target as RepoName);
  const { ownerId } = await publicRepo(repo);
  const { markdown, base } = await readme(repo);
  const readmeFields = { readme: markdown, hero: findHero(markdown, base) };
  if (!entry?.detail) {
    const { prs, privateDropped } = await searchPullRequests(`author:${ownerLogin} type:pr repo:${repo}`);
    return {
      mode: "new",
      slug: entry?.slug ?? null,
      repo,
      privateDropped,
      prs: prs.sort(newestFirst).map(summarisePullRequest),
      commits: await orphanCommits(repo, ownerId),
      ...readmeFields,
    };
  }
  const { stored, cutoff } = await storedArtifacts(entry);
  const storedUrls = new Set(stored.map(({ url }) => url));
  const { prs, privateDropped } = await searchPullRequests(
    `author:${ownerLogin} type:pr repo:${repo} ${mergedSince(cutoff, lastDay(null))}`,
  );
  const commits = await orphanCommits(repo, ownerId, cutoff);
  return {
    mode: "rerun",
    slug: entry.slug,
    repo,
    cutoff,
    privateDropped,
    stored,
    prs: prs
      .filter(({ mergedAt, url }) => mergedAt && mergedAt > cutoff && !storedUrls.has(url))
      .sort(newestFirst)
      .map(summarisePullRequest),
    commits: commits.filter(({ authoredDate, url }) => authoredDate > cutoff && !storedUrls.has(url)),
    ...readmeFields,
  };
}

async function pullRequest(url: string) {
  const { node } = await graphql<{ node: (PullRequestNode & { __typename: string; body: string }) | null }>(
    `query($url: URI!) { node: resource(url: $url) { __typename ... on PullRequest { body ${pullRequestFields} } } }`,
    { url },
  );
  if (node?.__typename !== "PullRequest") throw new Error(`No PR at ${url}.`);
  if (node.repository.isPrivate) throw new Error(`${url} is in a private repo.`);
  return { ...summarisePullRequest(node), body: node.body, files: node.files?.nodes ?? [] };
}

export async function runGithub(args: string[], options: Options = defaultOptions) {
  const [command, target] = args;
  if (args.length !== 2 || !target?.trim()) throw new Error(usage);
  if (command === "role") return role(target, options);
  if (command === "project") return project(target, options);
  if (command === "pr") return pullRequest(target);
  throw new Error(usage);
}

const usage = "Usage: pnpm --silent github role <slug> | project <slug|owner/repo> | pr <url>";

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runGithub(process.argv.slice(2)).then(
    (result) => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`),
    (error) => {
      console.error(error.message);
      process.exitCode = 1;
    },
  );
}
