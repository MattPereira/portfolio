import type { Project, Resume, Role } from "../../../src/content/types.ts";
import { widget } from "./projects/widget.ts";
import { acmeRerun } from "./roles/acme-rerun.ts";

const exampleLabs = {
  slug: "example-labs",
  title: "Engineer",
  employer: "Example Labs",
  location: "Remote",
  logo: { src: "/content/roles/example-labs/logo.svg", alt: "Example Labs logo" },
  summary: "Fixture Role with no portfolio file.",
  start: "2023-01",
  end: null,
  repos: [],
} satisfies Role;

const exampleApp = {
  slug: "example-app",
  title: "Example App",
  summary: "Fixture Project with no portfolio file.",
  start: "2024-01",
  end: null,
  repo: "example/app",
  url: "https://github.com/example/app",
  thumbnail: null,
} satisfies Project;

export const resume = {
  summary: "Fixture Resume Summary.",
  experience: [
    { role: exampleLabs, bullets: ["Built [a tool](https://example.com)", "Improved reliability"] },
    { role: acmeRerun, bullets: ["Shipped fixes", "Fixed critical bugs"] },
  ],
  projects: [
    { project: exampleApp, links: [], bullets: ["Built an app"] },
    { project: widget, links: [], bullets: [] },
  ],
  skills: ["TypeScript"],
} satisfies Resume;
