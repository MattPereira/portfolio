import type { Role } from "../types";

export const balancerLabs = {
  slug: "balancer-labs",
  title: "Software Engineer",
  employer: "Balancer Labs",
  logo: { src: "/content/roles/balancer-labs/logo.svg", alt: "Balancer Labs logo" },
  description:
    "Built balancer.fi's multi-step pool creation UI, SDK pool creation and liquidity operations, a Scaffold-ETH starter kit for v3 pools and hooks, and CI test coverage.",
  start: "2024-06",
  end: "2026-04",
  repos: [
    "balancer/b-sdk",
    "balancer/frontend-monorepo",
    "balancer/scaffold-balancer-v3",
    "balancer/docs-v3",
    "balancer/code-review",
    "balancer/balancer-v3-erc4626-tests",
  ],
  detail: {
    subtitle: "Balancer Labs",
    links: [
      { label: "balancer.fi", url: "https://balancer.fi" },
      { label: "GitHub", url: "https://github.com/balancer" },
    ],
    lede: "Built pool creation on balancer.fi and in the Balancer SDK, created a Scaffold-ETH starter kit for custom v3 pools and hooks, restored the frontend monorepo's skipped tests, wrote v3 developer docs, and reviewed ERC-4626 vaults and rate providers.",
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Solidity",
      "Foundry",
      "viem",
      "Wagmi",
      "TanStack Query",
      "Vitest",
      "Playwright",
      "GitHub Actions",
    ],
    highlights: [
      {
        heading: "Multi-step pool creation UI",
        body: "Built balancer.fi's pool creation form, breaking pool configuration into steps: choose a type, pick tokens with rate providers and weights, set details, fund, then create and initialize the pool. Added Gyro E-CLP creation, deriving curve parameters from a peak price and validating them with balancer-maths.",
        artifacts: [
          {
            kind: "pr",
            title: "[Pool Creation Step 2] : choose tokens",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/1469",
          },
          {
            kind: "pr",
            title: "[Pool Creation]: Initialize pool transactions",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/1527",
          },
          {
            kind: "pr",
            title: "feat: create gyro eclp",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/1762",
          },
        ],
      },
      {
        heading: "Pool creation and boosted liquidity in the SDK",
        body: "Added stable and ReClamm pool creation to the Balancer SDK with input validation and integration tests, computing ReClamm initial amounts from one token amount. Built support for a new composite router that infers wrapping and unwrapping, so boosted pool adds and removes take only the tokens users choose.",
        artifacts: [
          {
            kind: "pr",
            title: "Stable pool creation",
            repo: "balancer/b-sdk",
            url: "https://github.com/balancer/b-sdk/pull/425",
          },
          {
            kind: "pr",
            title: "feat: create ReClamm pools",
            repo: "balancer/b-sdk",
            url: "https://github.com/balancer/b-sdk/pull/658",
          },
          {
            kind: "pr",
            title: "New composite router for boosted pool operations",
            repo: "balancer/b-sdk",
            url: "https://github.com/balancer/b-sdk/pull/572",
          },
        ],
      },
      {
        heading: "Scaffold-ETH starter kit for v3 pools",
        body: "Created Scaffold Balancer, a Scaffold-ETH starter kit for prototyping custom pools and hooks on Balancer v3, with 100+ GitHub stars. Wrote its example pools and hooks, Foundry deploy scripts, and a Next.js playground whose pool queries and operations run through TanStack Query.",
        artifacts: [
          {
            kind: "pr",
            title: "Configure default pools & hooks examples",
            repo: "balancer/scaffold-balancer-v3",
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/71",
          },
          {
            kind: "pr",
            title: "Improved deploy script pattern",
            repo: "balancer/scaffold-balancer-v3",
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/64",
          },
          {
            kind: "pr",
            title: "Refactor async server state management using tanstack",
            repo: "balancer/scaffold-balancer-v3",
            url: "https://github.com/balancer/scaffold-balancer-v3/pull/72",
          },
        ],
      },
      {
        heading: "Restored test coverage in monorepo CI",
        body: "Unskipped every unit and integration test in the frontend monorepo, replacing a deprecated Fantom fork setup with Base. Added Playwright tests for proportional and single-token add and remove liquidity on v2 and v3 pools, and sped up pool creation tests with a fork snapshot and revert pattern.",
        artifacts: [
          {
            kind: "pr",
            title: "chore: unskip all unit & integration tests",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/2159",
          },
          {
            kind: "pr",
            title: "test: add /remove liquidity proportional & flexible",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/2135",
          },
          {
            kind: "pr",
            title: "fix: balancer e2e test speed & reliability",
            repo: "balancer/frontend-monorepo",
            url: "https://github.com/balancer/frontend-monorepo/pull/2367",
          },
        ],
      },
      {
        heading: "Developer docs for building on v3",
        body: "Wrote Balancer v3 guides for deploying a custom pool through a factory and for adding and removing liquidity with SDK examples. Served every docs page as markdown under the llms.txt standard so LLMs can read them. Produced an educational video series on building with Balancer's stack.",
        artifacts: [
          {
            kind: "pr",
            title: "Guide for deploying a pool using a factory",
            repo: "balancer/docs-v3",
            url: "https://github.com/balancer/docs-v3/pull/124",
          },
          {
            kind: "pr",
            title: "Add / Remove Liquidity guide updates",
            repo: "balancer/docs-v3",
            url: "https://github.com/balancer/docs-v3/pull/237",
          },
          {
            kind: "pr",
            title: "Adhere to new `/llms.txt` standard",
            repo: "balancer/docs-v3",
            url: "https://github.com/balancer/docs-v3/pull/252",
          },
        ],
      },
      {
        heading: "ERC-4626 and rate provider reviews",
        body: "Reviewed Morpho and Superform ERC-4626 vaults and rate providers on Mainnet and Base for compatibility with the Balancer v3 Vault, writing review reports and registry entries, and added Foundry fork tests for each vault.",
        artifacts: [
          {
            kind: "pr",
            title: "Morpho vaults and rate providers on base",
            repo: "balancer/code-review",
            url: "https://github.com/balancer/code-review/pull/229",
          },
          {
            kind: "pr",
            title: "Superform USDC rate providers and vaults on Mainnet and Base",
            repo: "balancer/code-review",
            url: "https://github.com/balancer/code-review/pull/257",
          },
          {
            kind: "pr",
            title: "Add first wave of morpho base vaults",
            repo: "balancer/balancer-v3-erc4626-tests",
            url: "https://github.com/balancer/balancer-v3-erc4626-tests/pull/14",
          },
        ],
      },
    ],
    resumeBullets: [
      "Built [liquidity pool creation UI](https://balancer.fi/create/step-1-type) abstracting complex pool configuration parameters into simple multi-step form",
      "Created a Scaffold-ETH starter kit for prototyping custom pools and hooks on Balancer V3 (100+ github stars)",
      "Implemented pool creation and liquidity operation features with unit and integration tests for the [Balancer SDK](https://github.com/balancer/b-sdk)",
      "Strengthened reliability of [frontend monorepo](https://github.com/balancer/frontend-monorepo) CI pipeline by improving unit, integration and E2E test coverage",
      "Produced developer documentation and [educational video series](https://www.youtube.com/playlist?list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw) covering how to build on Balancer’s stack",
      "Reviewed ERC-4626 and rate provider smart contracts to ensure compatibility with the Balancer V3 vault",
    ],
  },
} satisfies Role;
