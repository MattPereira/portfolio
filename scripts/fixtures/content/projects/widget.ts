import type { Project } from "../../../../src/content/types.ts";

export const widget = {
  slug: "widget",
  title: "Widget",
  summary: "Fixture Project with a Detail Page.",
  start: "2024-01",
  end: null,
  repo: "o/widget",
  url: "https://github.com/o/widget",
  thumbnail: null,
  detail: {
    subtitle: "Widget",
    links: [],
    lede: "Fixture.",
    stack: [],
    resumeBullets: [],
    highlights: [
      {
        heading: "Built it",
        body: "Fixture.",
        artifacts: [{ kind: "pr", title: "Init", repo: "o/widget", url: "https://github.com/o/widget/pull/1" }],
      },
    ],
  },
} satisfies Project;
