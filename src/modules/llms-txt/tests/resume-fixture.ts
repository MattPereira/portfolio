import type { ResumeInput } from "../index";
import { sentinels } from "./fixture";

const acme = {
  slug: "acme",
  title: "Software Engineer",
  employer: "Acme",
  location: "Remote",
  start: "2024-06",
  end: null,
  summary: sentinels.resumeBullet,
};

const gizmo = { slug: "gizmo", title: "Gizmo", start: "2023-05", end: null, repo: "owner/gizmo", summary: sentinels.resumeBullet };

export const resume: ResumeInput = {
  owner: { name: "Ada Owner", location: "Springfield, IL" },
  socials: [
    { id: "github", href: "https://github.com/owner" },
    { id: "twitter", href: "https://x.com/owner" },
    { id: "email", href: "mailto:ada@owner.example" },
  ],
  summary: "Engineer focused on tight feedback loops.",
  experience: [
    {
      role: acme,
      bullets: ["Built the [widget pipeline](https://acme.example/widgets) and cut build time in half"],
    },
    {
      role: { title: "Developer", employer: "Initech", location: "Austin, TX", start: "2022-01", end: "2023-11" },
      bullets: ["Maintained TPS reports"],
    },
  ],
  projects: [
    {
      project: gizmo,
      links: [{ label: "Website", url: "https://gizmo.example" }],
      bullets: ["Shipped a gizmo for golf clubs"],
    },
  ],
  skills: ["TypeScript, Solidity", "Vitest, Playwright"],
  credentials: [
    {
      title: "Software Factories",
      institution: "AI School",
      bullets: ["Built agent workflows"],
      start: "2026-11",
      end: "2026-11",
      url: "https://school.example",
    },
    {
      title: "Bachelor's Degree in Economics",
      institution: "State University",
      bullets: ["Graduated summa cum laude"],
      start: "2011-01",
      end: "2013-05",
      url: null,
    },
  ],
};
