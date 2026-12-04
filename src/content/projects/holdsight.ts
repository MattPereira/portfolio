import type { Project } from "../types";

const repo = "MattPereira/holdsight";
const commit = (sha: string) => `https://github.com/MattPereira/holdsight/commit/${sha}`;

export const holdsight = {
  slug: "holdsight",
  title: "HoldSight",
  description:
    "Portfolio tracker unifying wallets, exchanges and brokerages, with allocation Plans, durable transaction sync and an OAuth-protected MCP server for AI agents.",
  repo,
  url: "https://github.com/MattPereira/holdsight",
  thumbnail: {
    light: "/content/projects/holdsight/thumbnail.png",
    dark: "/content/projects/holdsight/thumbnail.png",
  },
  detail: {
    subtitle: "Track portfolio allocations, document Plans, and journal trade decisions",
    links: [{ label: "GitHub", url: "https://github.com/MattPereira/holdsight" }],
    lede: "Portfolio tracker consolidating wallets, exchanges and brokerages through one adapter registry, with Plans for each allocation. A durable sync pipeline ingests transaction history, and a self-hosted OAuth 2.1 MCP server lets AI agents query and update the portfolio.",
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Neon Postgres",
      "Drizzle ORM",
      "Better Auth",
      "Vercel Workflows",
      "MCP",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    highlights: [
      {
        heading: "One adapter registry for six providers",
        body: "Integrated EVM wallets, Hyperliquid, Lighter, Kraken, Plaid and Schwab, then routed refresh, balances and transaction feeds through one provider registry, so wallet, exchange and brokerage adapters share a single interface.",
        artifacts: [
          {
            kind: "commit",
            title: "Add portfolio provider registry with wallet/kraken/brokerage adapters",
            repo,
            url: commit("f7fa75365c245536b1676406fd656802f396bc52"),
          },
          {
            kind: "commit",
            title: "Add HyperCore portfolio sync",
            repo,
            url: commit("09e1e641facd81f2566b09f394a48190e9473412"),
          },
          {
            kind: "commit",
            title: "Add Schwab balance sync",
            repo,
            url: commit("ff82a80fd093d2347fdd5a98c0cb42041b123501"),
          },
        ],
      },
      {
        heading: "MCP server with self-hosted OAuth 2.1",
        body: "Replaced an API-key endpoint with a Streamable HTTP MCP server, where dynamically registered AI agents authenticate through the OAuth authorization-code flow to query and update portfolio data. Tokens are scoped to the MCP resource and encrypted at rest.",
        artifacts: [
          {
            kind: "commit",
            title: "feat: add OAuth-protected MCP server",
            repo,
            url: commit("73c8991ebfcc45248f26afb833749385665eb0f1"),
          },
          {
            kind: "commit",
            title: "feat: expose portfolio transactions over MCP",
            repo,
            url: commit("6379e9c2443f4e5264ac27efa984d9c99b68289e"),
          },
          {
            kind: "commit",
            title: "Encrypt OAuth tokens at rest",
            repo,
            url: commit("aa1cbdd531c43decc5a761c8110ff713b3195210"),
          },
        ],
      },
      {
        heading: "Durable, resumable transaction sync",
        body: "Built transaction history ingestion on Vercel Workflows, with a lease on each sync so only one run pages a provider at a time and an interrupted run resumes. Moved lease, loop, release and failure handling into one shared runner.",
        artifacts: [
          {
            kind: "commit",
            title: "Refactor transaction sync workflows",
            repo,
            url: commit("9b97e9fd94a6d368643d276a897465c99177b6b3"),
          },
          {
            kind: "commit",
            title: "feat: add Lighter trade sync support",
            repo,
            url: commit("f89e5435d74582de484b4de90940b4c4e9fd67ca"),
          },
          {
            kind: "commit",
            title: "sync wallet transaction history",
            repo,
            url: commit("aa550a766d45a6a098be342a8863382808b1d5c4"),
          },
        ],
      },
      {
        heading: "Plans with entry, risk and profit rules",
        body: "Replaced asset group theses with Plans that set allocation targets and record six commitments: thesis, invalidation, risk, profit, entry and adding. Moved the editor onto the Portfolio page as one autosaving form.",
        artifacts: [
          {
            kind: "commit",
            title: "Replace asset group theses with plans",
            repo,
            url: commit("a4765751d7a8c159d6942e4a3ef30cbc6914edd3"),
          },
          {
            kind: "commit",
            title: "Split Plan Exit into Risk and Profit, and Entry into Entry and Adding",
            repo,
            url: commit("f5a4dcfd87789926141e182355fb48821e022b10"),
          },
          {
            kind: "commit",
            title: "Autosave the Plans editor instead of Save/Cancel",
            repo,
            url: commit("8ff2c74706c8058ac0584328e96a20c2d79f8e31"),
          },
        ],
      },
      {
        heading: "Role-based access grants for shared accounts",
        body: "Moved sign-in admission from an environment allowlist to database access grants with admin and member roles, added switching between granted accounts, and routed every write and read through one authorization seam.",
        artifacts: [
          {
            kind: "commit",
            title: "Move Closed Instance admission to database access grants",
            repo,
            url: commit("3d0e64e6413d4c1e63e7f8ebcc81e5de0e050a83"),
          },
          {
            kind: "commit",
            title: "Enforce role-aware writes on Plans and Trade Journal Entries",
            repo,
            url: commit("f1cdfd624565a9eb128b0ed5c61d25fdbbdd9f75"),
          },
          {
            kind: "commit",
            title: "Say who is on screen, and authorize reads as explicitly as writes",
            repo,
            url: commit("3b9bc36414190d5ff6766c4d4094aea19858bedf"),
          },
        ],
      },
    ],
    resumeBullets: [
      "Integrated EVM wallets, Hyperliquid, Lighter, Kraken, Plaid, and Schwab behind one adapter registry",
      "Developed MCP server with self-hosted OAuth 2.1 auth for AI agents to query and update portfolio data",
      "Designed a durable, resumable sync pipeline with lease-based concurrency to ingest thousands of transactions",
    ],
  },
} satisfies Project;
