import type { Role } from "../types";

export const buidlGuidl = {
  slug: "buidl-guidl",
  title: "Full Stack Developer",
  employer: "Buidl Guidl",
  logo: { src: "/content/roles/buidl-guidl/logo.svg", alt: "Buidl Guidl logo" },
  description:
    "Built a Chainlink tutorial dapp, a Ponder indexer for stream cohort funding, and Foundry-based Scaffold-ETH and ETH Tech Tree challenges.",
  start: "2023-11",
  end: "2024-07",
  repos: [
    "MattPereira/speedrun-chainlink",
    "MattPereira/streamogator",
    "BuidlGuidl/eth-tech-tree-challenges-old",
    "BuidlGuidl/eth-tech-tree-backend",
    "scaffold-eth/Scaffold-ETH-DeFi-Challenges",
  ],
  detail: {
    subtitle: "Buidl Guidl",
    links: [
      { label: "buidlguidl.com", url: "https://buidlguidl.com" },
      { label: "GitHub", url: "https://github.com/BuidlGuidl" },
    ],
    lede: "Built Ethereum learning material and tooling at Buidl Guidl: a Scaffold-ETH tutorial for Chainlink price feeds, VRF and Automation, a Ponder indexer for stream cohort funding, and ETH Tech Tree and DeFi challenges built on Foundry.",
    stack: [
      "Solidity",
      "TypeScript",
      "Scaffold-ETH 2",
      "Next.js",
      "Foundry",
      "Hardhat",
      "Chainlink",
      "Ponder",
      "GraphQL",
      "PostgreSQL",
      "Express",
    ],
    highlights: [
      {
        heading: "Chainlink tutorial dapp",
        body: "Built Speedrun Chainlink, a Scaffold-ETH dapp that teaches developers to integrate Chainlink price feeds, VRF and Automation through live showcase pages, consumer contracts deployed on Sepolia, and a step-by-step README guide for each product.",
        artifacts: [
          {
            kind: "repo",
            title: "speedrun-chainlink",
            repo: "MattPereira/speedrun-chainlink",
            url: "https://github.com/MattPereira/speedrun-chainlink",
          },
          {
            kind: "commit",
            title: "basic fruit spinner complete",
            repo: "MattPereira/speedrun-chainlink",
            url: "https://github.com/MattPereira/speedrun-chainlink/commit/d93f76df4d314830546d85198f97279180da0629",
          },
          {
            kind: "commit",
            title: "basic automation showcase finished",
            repo: "MattPereira/speedrun-chainlink",
            url: "https://github.com/MattPereira/speedrun-chainlink/commit/6050df6c55d95ed08d80674412d2368ae33598bb",
          },
        ],
      },
      {
        heading: "Stream cohort indexer with Ponder",
        body: "Built StreamoGator, which indexes every Buidl Guidl stream cohort contract on Ethereum and Optimism with Ponder into a GraphQL server over Postgres. Aggregates per-builder withdrawal totals and averages, and the frontend paginates and sorts builders, streams and withdrawals with detail pages and charts.",
        artifacts: [
          {
            kind: "repo",
            title: "streamogator",
            repo: "MattPereira/streamogator",
            url: "https://github.com/MattPereira/streamogator",
          },
          {
            kind: "commit",
            title: "builder totals and recent withdrawals",
            repo: "MattPereira/streamogator",
            url: "https://github.com/MattPereira/streamogator/commit/b2fd5e1e3c4fdd87763edcc8a136b939199fcd70",
          },
          {
            kind: "commit",
            title: "add all stream contracts to ponder config and start work on pagination",
            repo: "MattPereira/streamogator",
            url: "https://github.com/MattPereira/streamogator/commit/c18f89d7a0c8e18fc60d77ab122055dace950468",
          },
        ],
      },
      {
        heading: "ETH Tech Tree challenge and grader",
        body: "Wrote the ETH Tech Tree's ETH streaming challenge: a Foundry contract that lets multiple accounts withdraw up to a capped amount over time, with tests and a themed challenge README. Started the grading backend's submission route, which validates the request, fetches a submitted contract's source from Etherscan into the challenge repo and runs forge test.",
        artifacts: [
          {
            kind: "pr",
            title: "ETH and Token Streaming Challenge",
            repo: "BuidlGuidl/eth-tech-tree-challenges-old",
            url: "https://github.com/BuidlGuidl/eth-tech-tree-challenges-old/pull/19",
          },
          {
            kind: "pr",
            title: "Initial setup for challenge submission route",
            repo: "BuidlGuidl/eth-tech-tree-backend",
            url: "https://github.com/BuidlGuidl/eth-tech-tree-backend/pull/7",
          },
        ],
      },
      {
        heading: "Scaffold-ETH DeFi challenge on Foundry",
        body: "Moved the Scaffold-ETH DeFi Challenges repo from Hardhat to Foundry, then transplanted the Sommelier ERC-4626 adaptor challenge into Scaffold-ETH 2, pruning unused submodules and conflicting dependencies so its contracts compile, deploy on a fork and run in the dapp.",
        artifacts: [
          {
            kind: "pr",
            title: "swap SE-2 w/ hardhat for SE-2 w/ foundry",
            repo: "scaffold-eth/Scaffold-ETH-DeFi-Challenges",
            url: "https://github.com/scaffold-eth/Scaffold-ETH-DeFi-Challenges/pull/22",
          },
          {
            kind: "pr",
            title: "Challenge 2 transplant existing foundry project into se2",
            repo: "scaffold-eth/Scaffold-ETH-DeFi-Challenges",
            url: "https://github.com/scaffold-eth/Scaffold-ETH-DeFi-Challenges/pull/28",
          },
          {
            kind: "pr",
            title: "Challenge 2: Fix submodule dependencies",
            repo: "scaffold-eth/Scaffold-ETH-DeFi-Challenges",
            url: "https://github.com/scaffold-eth/Scaffold-ETH-DeFi-Challenges/pull/26",
          },
        ],
      },
    ],
    resumeBullets: [
      "Built an interactive Scaffold-ETH tutorial dapp teaching Chainlink price feed, VRF, and automation integrations",
      "Used Ponder framework to query on-chain data to aggregate member funding stream totals with frontend display",
      "Mentored community members through technical blockers in smart contracts and dAPP architecture",
    ],
  },
} satisfies Role;
