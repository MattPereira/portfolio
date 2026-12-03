import type { Role } from "../types";

export const balancerLabs = {
  slug: "balancer-labs",
  title: "Software Engineer",
  employer: "Balancer Labs",
  logo: { src: "/content/roles/balancer-labs/logo.svg", alt: "Balancer Labs logo" },
  description:
    "Built a multi-step pool creation UI and SDK liquidity operations, a Scaffold-ETH starter kit for V3 pools and hooks, and deeper monorepo CI coverage.",
  start: "2024-06",
  end: "2026-04",
  repos: ["balancer/b-sdk", "balancer/frontend-monorepo"],
  detail: {
    subtitle: "Balancer Labs",
    links: [
      { label: "balancer.fi", url: "https://balancer.fi" },
      { label: "GitHub", url: "https://github.com/balancer" },
    ],
    lede: "Abstracted pool configuration into a multi-step UI, shipped pool creation and liquidity operations in the SDK, and deepened monorepo CI coverage.",
    stack: ["TypeScript", "React", "Next.js", "viem", "Solidity", "Vitest", "GitHub Actions"],
    highlights: [
      {
        heading: "Pool creation in the SDK",
        body: "Shipped pool creation and liquidity operations with unit and integration tests run against forked chains.",
        artifacts: [
          {
            kind: "pr",
            title: "test: bump GyroECLP fork block to include factory deployment",
            repo: "balancer/b-sdk",
            url: "https://github.com/balancer/b-sdk/pull/824",
          },
        ],
      },
      {
        heading: "CI reliability",
        body: "Cut flaky end-to-end runs and consolidated CI checks so the monorepo pipeline stayed green and fast.",
        artifacts: [
          {
            kind: "pr",
            title: "fix: balancer e2e test speed & reliability",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/2367",
          },
          {
            kind: "pr",
            title: "ci: consolidate checks to all use ubuntu-latest",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/2382",
          },
          {
            kind: "pr",
            title: "fix: remove duplicate pnpm store cache in CI",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/2380",
          },
        ],
      },
      {
        heading: "Agent-ready repos",
        body: "Wrote agent context for the SDK and frontend so coding agents could work in both repos without hand-holding.",
        artifacts: [
          {
            kind: "pr",
            title: "chore: add AGENTS.md",
            repo: "balancer/b-sdk",
            url: "https://github.com/balancer/b-sdk/pull/825",
          },
          {
            kind: "pr",
            title: "docs: expand AGENTS.md",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/2383",
          },
        ],
      },
    ],
  },
} satisfies Role;
