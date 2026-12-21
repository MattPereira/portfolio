import type { Project } from "../types";

const repo = "MattPereira/open-caddie";

export const openCaddie = {
  slug: "open-caddie",
  title: "Open Caddie",
  summary:
    "Golf scoring for match play, skins, and tournaments, with club season standings. A software factory built on GitHub Actions uses agents to triage issues, implement changes, and review pull requests.",
  start: "2022-06",
  end: null,
  repo,
  url: "https://github.com/MattPereira/open-caddie",
  thumbnail: {
    light: "/content/projects/open-caddie/hero.png",
    dark: "/content/projects/open-caddie/hero.png",
  },
  detail: {
    subtitle: "Track match play, skins games, tournament rounds, and season standings for golf clubs",
    links: [
      { label: "opencaddie.app", url: "https://opencaddie.app" },
      { label: "GitHub", url: "https://github.com/MattPereira/open-caddie" },
      { label: "First version", url: "https://github.com/MattPereira/contra-costa-golf-club" },
    ],
    lede: "Golf scorekeeping platform a club of about 40 has used since late 2022, rebuilt in 2026. Covers match play, skins, tournaments and club seasons. AI turns scorecard photos into scores, with an eval harness measuring each model. Agent workflows triage issues, implement them and review the PRs.",
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "PostgreSQL",
      "Drizzle",
      "Vercel AI SDK",
      "Langfuse",
      "Tailwind CSS",
      "Vitest",
      "Playwright",
    ],
    highlights: [
      {
        heading: "Match play, skins and tournaments",
        body: "Built scoring for singles, three-ball, four-ball and skins on relative playing handicaps, with one write path for every Round scorecard and Pairings that let players score their own group.",
        artifacts: [
          {
            kind: "pr",
            title: "Matches: centralize Match Play, Skins and format policy",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/77",
          },
          {
            kind: "pr",
            title: "Rounds: one Scorer rule and one write path for Round scorecards",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/59",
          },
          {
            kind: "pr",
            title: "Pairings: pairing-mates may write each other's scores",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/50",
          },
        ],
      },
      {
        heading: "Club seasons and standings",
        body: "Gave clubs numbered seasons with their own points rules, and derived standings from the underlying rounds through a pure computation, so a corrected score reorders the table.",
        artifacts: [
          {
            kind: "pr",
            title: "Add Club-owned Season records alongside legacy fields",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/23",
          },
          {
            kind: "pr",
            title: "Deepen Season Standings behind a pure computeSeasonStandings",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/108",
          },
          {
            kind: "pr",
            title: "Season Standings audit fixes (#126 step 0)",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/127",
          },
        ],
      },
      {
        heading: "AI scorecard import with evals",
        body: "Automated capturing course data and round scores from scorecard photos, backed by an eval harness that scores model output against hand-checked scorecards so swapping models is a measured decision.",
        artifacts: [
          {
            kind: "commit",
            title: "add scorecard parsing spike with truth-based eval",
            repo,
            url: "https://github.com/MattPereira/open-caddie/commit/236b1a59bdc5c9771b023659ead0c7c2bb0e2a1c",
          },
          {
            kind: "commit",
            title: "upload scorecard image and parse tees data for previously existing courses",
            repo,
            url: "https://github.com/MattPereira/open-caddie/commit/7741f5673312d853dffdb6918ac3c654227cc683",
          },
          {
            kind: "commit",
            title: "Consolidate scorecard eval harness under evals/scorecard-import",
            repo,
            url: "https://github.com/MattPereira/open-caddie/commit/3191f576de2beb5dafc6ce35d0a6e373a2f57c9b",
          },
        ],
      },
      {
        heading: "Deep modules with enforced boundaries",
        body: "Restructured the app into deep modules whose entry points are enforced by dependency-cruiser, split by runtime, with tests arranged through those entry points.",
        artifacts: [
          {
            kind: "pr",
            title: "Deep modules vertical slice: enforce entry-point boundaries, migrate Season Standings",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/117",
          },
          {
            kind: "pr",
            title: "Split module entry points by runtime: index.ts (anywhere) + server.ts (server-only)",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/160",
          },
          {
            kind: "pr",
            title: "Arrange module tests through entry points (#151)",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/194",
          },
        ],
      },
      {
        heading: "Isolated test databases and CI",
        body: "Guarded tests to local databases with one per worker, added a Playwright end-to-end harness with golden-path tests, and split CI into static, unit and integration jobs.",
        artifacts: [
          {
            kind: "pr",
            title: "Test DB guardrails: local-only guard and per-worker test databases",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/115",
          },
          {
            kind: "pr",
            title: "Add Playwright e2e harness and golden-path tests",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/323",
          },
          {
            kind: "pr",
            title: "CI: split Checks into Static, Unit and Integration jobs; rename E2e to E2E",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/326",
          },
        ],
      },
      {
        heading: "Agent software factory on GitHub Actions",
        body: "Adapted a software factory of GitHub Actions agent workflows to the app. Labels route issues through three agents: explore triages, implement opens a draft PR, and review commits fixes and posts a verdict. Traces every agent run in Langfuse to see what it did and what it cost.",
        artifacts: [
          {
            kind: "pr",
            title: "Send each Remote Agent Run's traces to Langfuse Cloud",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/578",
          },
          {
            kind: "pr",
            title: "Factory slice 1: Sandcastle foundation + implement workflow",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/185",
          },
          {
            kind: "pr",
            title: "Factory slice 2: review workflow",
            repo,
            url: "https://github.com/MattPereira/open-caddie/pull/190",
          },
        ],
      },
    ],
    resumeBullets: [
      "Built and maintained a golf scoring app used by a club of about 40 since late 2022, rebuilt as Open Caddie in 2026",
      "Automated development with software factory using agents to triage, implement issues and review PRs",
      "Developed multiplayer formats including match play, skins games, and tournaments with handicap-based scoring",
      "Created club organization tools to manage memberships, track season standings, and customize point scoring",
      "Integrated AI workflows to automate capturing course scorecards and player scores using image uploads",
    ],
  },
} satisfies Project;
