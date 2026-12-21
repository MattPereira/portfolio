import type { Role } from "../../../../src/content/types.ts";

export const acme = {
  slug: "acme",
  title: "Engineer",
  employer: "Acme",
  location: "Remote",
  logo: { src: "/content/roles/acme/logo.svg", alt: "Acme logo" },
  summary: "Fixture Role without a Detail Page.",
  start: "2024-06",
  end: "2024-08",
  repos: [],
} satisfies Role;
