import { owner } from "./site.ts";
import type { JobSearch } from "./types.ts";

export const jobSearch: JobSearch = {
  facts: [
    { label: "Level", value: "Mid-level to Senior" },
    {
      label: "Experience",
      value:
        "4+ years building web applications (since June 2022), including volunteer, open source and personal project work",
    },
    { label: "Location", value: `${owner.location} (Pacific Time)` },
    { label: "Work mode", value: "Remote, hybrid or on-site" },
    { label: "Work authorization", value: "US, no sponsorship needed" },
    { label: "Open to relocating to", value: "Austin, Houston or Denver" },
    {
      label: "Best achievement",
      value:
        "Built a golf scoring app in 2022 that a club of about 40 still uses, then rebuilt it in 2026 as Open Caddie, with AI scorecard import and an agent software factory",
    },
  ],
  targetRoles: ["Full Stack Web3 Engineer", "AI Product Engineer", "Full Stack Product Engineer"],
  superpowers: [
    "Makes teams faster: cut type checking time by 87% at Walletbeat, restored skipped tests in Balancer's CI, and runs agents that triage, implement and review on Open Caddie",
    "Builds it, then teaches it: created a Balancer V3 starter kit with 100+ GitHub stars, plus developer docs and a video series",
    "Owns products end to end: a golf club of about 40 has kept score on the same app since late 2022, through a full rebuild",
  ],
  excitingWork: [
    "Building products end to end for people who use them every day",
    "Agent workflows that take on more of the path from idea to production",
    "Making complex protocols simple to use, through UI and developer tools",
    "Codebases where fast feedback loops and code quality are taken seriously",
  ],
};
