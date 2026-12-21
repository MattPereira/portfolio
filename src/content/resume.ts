import { openCaddie } from "./projects/open-caddie.ts";
import { scaffoldBalancerV3 } from "./projects/scaffold-balancer-v3.ts";
import { balancerLabs } from "./roles/balancer-labs.ts";
import { buidlGuidl } from "./roles/buidl-guidl.ts";
import { hackForLa } from "./roles/hack-for-la.ts";
import { walletbeat } from "./roles/walletbeat.ts";
import type { Resume } from "./types.ts";

export const resume: Resume = {
  summary:
    "Full stack software engineer focused on strategic programming, code quality, and fast feedback loops. Experienced building production applications, improving software reliability, and automating complex development processes.",
  experience: [
    {
      role: walletbeat,
      bullets: [
        "Strengthened CI and decentralized deployment reliability while reducing Typescript type checking time by 87%",
        "Improved wallet rating accuracy by refining evaluation logic and expanding test coverage across wallet variants",
        "Made IPFS deploys resilient to provider outages by verifying builds against redundant providers and gateways",
      ],
    },
    {
      role: balancerLabs,
      bullets: [
        "Built [liquidity pool creation UI](https://github.com/balancer/frontend-monorepo/tree/main/packages/lib/modules/pool/actions/create) abstracting complex pool configuration parameters into simple multi-step form",
        "Created a Scaffold-ETH starter kit for prototyping custom pools and hooks on Balancer V3 (100+ github stars)",
        "Implemented pool creation and liquidity operation features with unit and integration tests for the [Balancer SDK](https://github.com/balancer/b-sdk)",
        "Strengthened reliability of [frontend monorepo](https://github.com/balancer/frontend-monorepo) CI pipeline by improving unit, integration and E2E test coverage",
        "Produced developer documentation and [educational video series](https://www.youtube.com/playlist?list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw) covering how to build on Balancer's stack",
        "Reviewed ERC-4626 and rate provider smart contracts to ensure compatibility with the Balancer V3 vault",
      ],
    },
    {
      role: buidlGuidl,
      bullets: [
        "Built an interactive Scaffold-ETH tutorial dapp teaching Chainlink price feed, VRF, and automation integrations",
        "Used Ponder framework to query on-chain data to aggregate member funding stream totals with frontend display",
        "Mentored community members through technical blockers in smart contracts and dAPP architecture",
      ],
    },
    {
      role: hackForLa,
      bullets: [
        "Implemented Figma designs using React, Typescript, and Sass for volunteer matching platform",
        "Built front-end forms and fixed Express server bugs for a volunteer relationship management system",
        "Streamlined developer onboarding with a contributor guide, PR template, and GitHub Actions review workflow",
      ],
    },
  ],
  projects: [
    {
      project: openCaddie,
      links: [{ label: "Website", url: "https://opencaddie.app/" }],
      bullets: [
        "Automated development with software factory using agents to triage, implement issues and review PRs",
        "Built a golf scorekeeping platform with multiplayer formats including match play, skins games, and tournaments",
        "Created club organization tools to manage memberships, track season standings, and customize point scoring",
        "Integrated AI workflows to automate capturing course scorecards and player scores using image uploads",
        "Structured codebase architecture into deep modules with entry-point boundaries enforced by dependency-cruiser",
      ],
    },
    {
      project: scaffoldBalancerV3,
      links: [
        {
          label: "Youtube",
          url: "https://www.youtube.com/watch?v=m6q5M34ZdXw&list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw&index=1&t=1s",
        },
      ],
      bullets: [
        "Wrote Foundry scripts to deploy tokens, custom liquidity pools, and hooks contracts on Balancer V3",
        "Built Next.js playground to inspect pool configurations and execute swaps, add liquidity, and remove liquidity",
        "Produced companion video tutorials teaching protocol architecture, custom AMMs, pool hooks, and routers",
      ],
    },
  ],
  skills: [
    "Blockchain, Ethereum, Viem, Wagmi, Solidity, Foundry, Hardhat, Tenderly, ERC-20, ERC-4626, Permit2",
    "Next.js, React, Tanstack, Shadcn, Tailwind, Vitest, Playwright, Node.js, PostgreSQL, SQL, Drizzle, Neon",
    "Claude Code, Codex, Orca, Cursor, Zed, MCP, Vercel, Typescript, Python, Github Actions",
  ],
};
