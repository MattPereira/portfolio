import type { Project } from "../types";

const repo = "balancer/scaffold-balancer-v3";

export const scaffoldBalancerV3 = {
  slug: "scaffold-balancer-v3",
  title: "Scaffold Balancer",
  summary:
    "Starter kit for prototyping custom liquidity pools and hooks contracts on Balancer v3, with Foundry deploy scripts and a Next.js pool operations playground.",
  start: "2024-03",
  end: "2025-01",
  repo,
  url: "https://github.com/balancer/scaffold-balancer-v3",
  thumbnail: {
    light: "/content/projects/scaffold-balancer-v3/thumbnail.png",
    dark: "/content/projects/scaffold-balancer-v3/thumbnail.png",
  },
  showStars: true,
  detail: {
    subtitle: "A starter kit for building on top of Balancer v3",
    links: [
      { label: "GitHub", url: "https://github.com/balancer/scaffold-balancer-v3" },
      {
        label: "YouTube",
        url: "https://www.youtube.com/watch?v=m6q5M34ZdXw&list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw",
      },
    ],
    lede: "Scaffold-ETH starter kit for building custom pools and hooks on Balancer v3. Foundry scripts deploy example contracts to a local fork, a Next.js playground inspects and operates the pools, and companion videos teach the protocol.",
    stack: [
      "Solidity",
      "Foundry",
      "TypeScript",
      "Next.js",
      "React",
      "Scaffold-ETH 2",
      "Balancer SDK",
      "Viem",
      "Wagmi",
      "TanStack Query",
      "Permit2",
    ],
    highlights: [
      {
        heading: "Foundry deploy scripts for pools and hooks",
        body: "Wrote Foundry scripts that deploy mock tokens, pool factories, custom pools and hooks contracts to a local fork in one command, each pool script setting its own registration and initialization config, with deployments hot-reloading into the frontend.",
        artifacts: [
          {
            kind: "pr",
            title: "Improved deploy script pattern",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/64",
          },
          {
            kind: "pr",
            title: "Add constant product pool & hooks page",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/56",
          },
          {
            kind: "pr",
            title: "Full stack development on local fork of Sepolia",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/33",
          },
        ],
      },
      {
        heading: "Pool operations playground",
        body: "Built a Next.js playground that reads pool configuration, composition and hooks from the Vault and runs swaps, add liquidity and remove liquidity through the Balancer SDK, with Permit2 approvals and TanStack Query handling caching, pending and error states.",
        artifacts: [
          {
            kind: "pr",
            title: "Set up pool actions component",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/25",
          },
          {
            kind: "pr",
            title: "Refactor async server state management using tanstack",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/72",
          },
          {
            kind: "pr",
            title: "Build calls with permit2",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/74",
          },
        ],
      },
      {
        heading: "Example custom pools and hooks",
        body: "Wrote constant sum, constant product and weighted pool examples, each paired with a hook (lottery, veBAL fee discount, exit fee), and Foundry tests for the factories, pools and hooks.",
        artifacts: [
          {
            kind: "pr",
            title: "Configure default pools & hooks examples",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/71",
          },
          {
            kind: "pr",
            title: "Add support for weighted pools",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/70",
          },
          {
            kind: "pr",
            title: "Add hooks example test",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/63",
          },
        ],
      },
      {
        heading: "Tracked Balancer v3 to mainnet launch",
        body: "Updated contracts and scripts through each v3 testnet deployment, then moved the scaffold from a Sepolia fork to a Mainnet fork with launch addresses once v3 went live.",
        artifacts: [
          {
            kind: "pr",
            title: "Update to deploy 12",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/118",
          },
          {
            kind: "pr",
            title: "Updates for 5th testnet release of v3 including hooks!",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/49",
          },
          {
            kind: "pr",
            title: "Update to v3 deploy 8",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/77",
          },
        ],
      },
      {
        heading: "Companion video tutorials",
        body: "Produced video tutorials teaching protocol architecture, custom AMMs, pool hooks and routers, refining the scaffold's contracts and deploy scripts while recording them.",
        artifacts: [
          {
            kind: "pr",
            title: "Improvements made during recording of intro to scaffold",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/75",
          },
          {
            kind: "pr",
            title: "Contract updates from recording constant product video",
            repo,
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/62",
          },
        ],
      },
    ],
    resumeBullets: [
      "Wrote Foundry scripts to deploy tokens, custom liquidity pools, and hooks contracts on Balancer V3",
      "Built Next.js playground to inspect pool configurations and execute swaps, add liquidity, and remove liquidity",
      "Produced companion video tutorials teaching protocol architecture, custom AMMs, pool hooks, and routers",
    ],
  },
} satisfies Project;
