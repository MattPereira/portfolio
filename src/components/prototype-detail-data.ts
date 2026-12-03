// PROTOTYPE — mock Detail Page content for ticket #13. Shapes, not final copy.

export interface CodeArtifact {
  repo: string;
  title: string;
  url: string;
  kind: "PR" | "Issue" | "Repo";
}

export interface Highlight {
  heading: string;
  body: string;
  artifacts: CodeArtifact[];
}

export interface Detail {
  kind: "role" | "project";
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
  dates?: string;
  stack: string[];
  links: { label: string; url: string }[];
  summary: string;
  highlights: Highlight[];
}

export const details: Detail[] = [
  {
    kind: "role",
    slug: "balancer",
    title: "Software Engineer",
    subtitle: "Balancer Labs",
    icon: "/balancer.svg",
    dates: "Jun 2024 – Apr 2026",
    stack: ["TypeScript", "React", "Next.js", "viem", "Solidity", "Vitest", "GitHub Actions"],
    links: [{ label: "balancer.fi", url: "https://balancer.fi" }],
    summary:
      "Abstracted pool configuration into a multi-step UI, shipped pool creation and liquidity operations in the SDK, and deepened monorepo CI coverage.",
    highlights: [
      {
        heading: "Pool creation in the SDK",
        body: "Shipped pool creation and liquidity operations with unit and integration tests run against forked chains.",
        artifacts: [
          {
            repo: "balancer/b-sdk",
            title: "test: bump GyroECLP fork block to include factory deployment",
            url: "https://github.com/balancer/b-sdk/pull/824",
            kind: "PR",
          },
        ],
      },
      {
        heading: "CI reliability",
        body: "Cut flaky end-to-end runs and consolidated CI checks so the monorepo pipeline stayed green and fast.",
        artifacts: [
          {
            repo: "balancer/frontend-monorepo",
            title: "fix: balancer e2e test speed & reliability",
            url: "https://github.com/balancer/frontend-monorepo/pull/2367",
            kind: "PR",
          },
          {
            repo: "balancer/frontend-monorepo",
            title: "ci: consolidate checks to all use ubuntu-latest",
            url: "https://github.com/balancer/frontend-monorepo/pull/2382",
            kind: "PR",
          },
          {
            repo: "balancer/frontend-monorepo",
            title: "fix: remove duplicate pnpm store cache in CI",
            url: "https://github.com/balancer/frontend-monorepo/pull/2380",
            kind: "PR",
          },
        ],
      },
      {
        heading: "Agent-ready repos",
        body: "Wrote agent context for the SDK and frontend so coding agents could work in both repos without hand-holding.",
        artifacts: [
          {
            repo: "balancer/b-sdk",
            title: "chore: add AGENTS.md",
            url: "https://github.com/balancer/b-sdk/pull/825",
            kind: "PR",
          },
          {
            repo: "balancer/frontend-monorepo",
            title: "docs: expand AGENTS.md",
            url: "https://github.com/balancer/frontend-monorepo/pull/2383",
            kind: "PR",
          },
        ],
      },
    ],
  },
  {
    kind: "project",
    slug: "scaffold-balancer-v3",
    title: "Scaffold Balancer V3",
    subtitle: "Starter kit for Balancer V3 pools and hooks",
    icon: "/balancer.svg",
    stack: ["Solidity", "Foundry", "Next.js", "Scaffold-ETH 2"],
    links: [{ label: "GitHub", url: "https://github.com/balancer/scaffold-balancer-v3" }],
    summary:
      "A Scaffold-ETH 2 starter kit for building, testing, and deploying custom Balancer V3 pools and hooks, with docs and videos. 100+ stars.",
    highlights: [
      {
        heading: "Why it exists",
        body: "Building a custom pool meant stitching together the vault, factories, and a frontend by hand. The kit gives a working end-to-end setup in one command.",
        artifacts: [
          {
            repo: "balancer/scaffold-balancer-v3",
            title: "scaffold-balancer-v3",
            url: "https://github.com/balancer/scaffold-balancer-v3",
            kind: "Repo",
          },
        ],
      },
      {
        heading: "How it works",
        body: "Foundry scripts deploy example pools and hooks to a local fork; the Next.js frontend reads their state and drives swaps and liquidity operations.",
        artifacts: [],
      },
    ],
  },
];

export function findDetail(kind: string, slug: string) {
  return details.find(d => d.kind === kind && d.slug === slug);
}
