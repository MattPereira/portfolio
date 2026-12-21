import type { Role } from "../types";

export const walletbeat = {
  slug: "walletbeat",
  title: "Open Source Contributor",
  employer: "Walletbeat",
  location: "Remote",
  logo: { src: "/content/roles/walletbeat/logo.png", alt: "Walletbeat logo" },
  summary: "Hardened Walletbeat's build pipeline and the logic behind its open wallet ratings.",
  start: "2026-08",
  end: null,
  repos: ["walletbeat/walletbeat"],
  detail: {
    subtitle: "Walletbeat",
    links: [
      { label: "walletbeat.eth.limo", url: "https://walletbeat.eth.limo" },
      { label: "GitHub", url: "https://github.com/walletbeat" },
    ],
    lede: "Contributes to Walletbeat, an open repository of EVM-compatible wallets: cut type checking time by 87%, brought Svelte under CI type checks, made IPFS deploys resilient to provider outages, and fixed how wallet stages and variants are rated.",
    stack: ["TypeScript", "Svelte", "Astro", "Vitest", "GitHub Actions", "IPFS", "ENS"],
    highlights: [
      {
        heading: "87% faster type checking",
        body: "Traced slow checks to a 73,200-member template literal union behind CalendarDate and narrowed its year range, cutting astro check from 163s to 21s. Added svelte-check, fixed the type errors it surfaced in wallet components, and made it a required CI check.",
        artifacts: [
          {
            kind: "pr",
            title: "Shrink CalendarDate range to speed up type checking",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1204",
          },
          {
            kind: "pr",
            title: "Add initial Svelte type checking",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1148",
          },
          {
            kind: "pr",
            title: "CI: require `check:svelte`  to pass",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1280",
          },
        ],
      },
      {
        heading: "Resilient IPFS deploys",
        body: "Replaced retired gateways in the deploy check with direct IPFS provider checks, verifying each root block against the build's CID, with exponential backoff and a gateway fallback. Added a second provider router and gateway so one outage no longer fails CI, and fixed the ENS content-hash prefix.",
        artifacts: [
          {
            kind: "pr",
            title: "Fix deploys by checking IPFS providers directly",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1317",
          },
          {
            kind: "pr",
            title: "Add IPFS availability check redundancy",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1377",
          },
          {
            kind: "pr",
            title: "Fix IPFS content-hash prefix in ENS content check",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1330",
          },
        ],
      },
      {
        heading: "Accurate wallet ratings",
        body: "Fixed stage evaluation to stop at the first failed or unresolved stage and mark wallets UNRATED when data is missing. Split variant outcome IDs so each wallet variant shows its own details, and added an invariant test that feature references propagate across every rated variant.",
        artifacts: [
          {
            kind: "pr",
            title: "Fix wallet stage evaluation",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1294",
          },
          {
            kind: "pr",
            title: "Fix transaction inclusion variant detection for L1 broadcast support",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1331",
          },
          {
            kind: "pr",
            title: "Test feature reference propagation",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1217",
          },
        ],
      },
      {
        heading: "Build-time content checks",
        body: "Added a checker that resolves every internal link in the build output, and prose checks that ban semicolons and em dashes and limit repeated words across wallet reports.",
        artifacts: [
          {
            kind: "pr",
            title: "Test: build output internal link checker",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1255",
          },
          {
            kind: "pr",
            title: "Reduce AI tells in wallet prose",
            repo: "walletbeat/walletbeat",
            url: "https://github.com/walletbeat/walletbeat/pull/1635",
          },
        ],
      },
    ],
    resumeBullets: [
      "Strengthened CI and decentralized deployment reliability while reducing TypeScript type checking time by 87%",
      "Improved wallet rating accuracy by refining evaluation logic and expanding test coverage across wallet variants",
      "Made IPFS deploys resilient to provider outages by verifying builds against redundant providers and gateways",
    ],
  },
} satisfies Role;
