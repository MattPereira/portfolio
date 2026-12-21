import type { Role } from "../../../../src/content/types.ts";

export const acmeRerun = {
  slug: "acme-rerun",
  title: "Engineer",
  employer: "Acme",
  location: "Remote",
  logo: { src: "/content/roles/acme/logo.svg", alt: "Acme logo" },
  summary: "Fixture Role with a Detail Page.",
  start: "2024-06",
  end: "2025-02",
  repos: ["acme/app"],
  detail: {
    subtitle: "Acme",
    links: [],
    lede: "Fixture.",
    stack: [],
    resumeBullets: ["Shipped fixes", "Fixed bugs"],
    highlights: [
      {
        heading: "Shipped things",
        body: "Fixture.",
        artifacts: [
          { kind: "pr", title: "Old title", repo: "acme/app", url: "https://github.com/acme/app/pull/1" },
          { kind: "commit", title: "Fix build", repo: "acme/app", url: "https://github.com/acme/app/commit/abc" },
          { kind: "repo", title: "acme/app", repo: "acme/app", url: "https://github.com/acme/app" },
        ],
      },
    ],
  },
} satisfies Role;
