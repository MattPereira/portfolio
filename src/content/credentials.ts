import type { Credential } from "./types";

/** Newest first. */
export const credentials = [
  {
    slug: "aihero-software-factories",
    title: "Software Factories for Real Engineers",
    institution: "AIHero.dev",
    logo: { src: "/content/credentials/aihero-software-factories/logo.svg", alt: "AI Hero logo" },
    bullets: [
      "Built AI powered workflows with spec-driven delegation, agent-friendly architecture, and automated reviews.",
      "Applied context management, agent steering, skills, and task decomposition to AI-assisted development.",
    ],
    start: "2026-11",
    end: "2026-11",
    url: "https://www.aihero.dev/cohorts/software-factories-for-real-engineers-xdy1m",
  },
  {
    slug: "springboard",
    title: "Software Engineering Certification",
    institution: "Springboard",
    logo: { src: "/content/credentials/springboard/logo.png", alt: "Springboard logo" },
    bullets: [
      "Completed 700+ hour course mastering full stack web development with 1:1 industry expert mentor oversight.",
    ],
    start: "2022-01",
    end: "2022-09",
    url: "https://www.springboard.com/landing/software-engineering-career-track/",
  },
  {
    slug: "azusa-pacific",
    title: "Bachelor’s Degree in Economics",
    institution: "Azusa Pacific University",
    logo: { src: "/content/credentials/azusa-pacific/logo.svg", alt: "Azusa Pacific University seal" },
    bullets: [
      "Received the outstanding senior award in economics and graduated summa cum laude with 3.97 GPA.",
    ],
    start: "2011-01",
    end: "2013-05",
    url: null,
  },
] satisfies Credential[];
