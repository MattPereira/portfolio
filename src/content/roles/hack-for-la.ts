import type { Role } from "../types";

export const hackForLa = {
  slug: "hack-for-la",
  title: "Full Stack Developer",
  employer: "Hack For LA",
  location: "Remote",
  logo: { src: "/content/roles/hack-for-la/logo.png", alt: "Hack For LA logo", opticalScale: 1.25 },
  summary: "Turned Figma designs into working front ends for two Hack for LA volunteer platforms.",
  start: "2022-12",
  end: "2023-11",
  repos: ["hackforla/CivicTechJobs", "hackforla/VRMS", "hackforla/website"],
  detail: {
    subtitle: "Hack For LA",
    links: [
      { label: "hackforla.org", url: "https://www.hackforla.org" },
      { label: "GitHub", url: "https://github.com/hackforla" },
    ],
    lede: "Contributed to two Hack For LA civic tech apps: implemented Figma designs in React, TypeScript and Sass for CivicTechJobs, a volunteer matching platform, and built forms and fixed Express server bugs in VRMS, a volunteer relationship management system.",
    stack: [
      "React",
      "TypeScript",
      "Sass",
      "Node.js",
      "Express",
      "Material UI",
      "Tailwind CSS",
      "React Hook Form",
      "Django",
      "GitHub Actions",
    ],
    highlights: [
      {
        heading: "Figma designs in React and Sass",
        body: "Turned CivicTechJobs Figma handoffs into React and TypeScript components styled with Sass: a custom 404 page with its illustration exported from Figma, a chevron scroll component using CSS scroll snap with labelled icon buttons, and a shared page layout replacing per-page navbar and footer imports.",
        artifacts: [
          {
            kind: "pr",
            title: "Add custom 404 page",
            repo: "hackforla/CivicTechJobs",
            url: "https://github.com/hackforla/CivicTechJobs/pull/384",
          },
          {
            kind: "pr",
            title: "Chevron scroll component",
            repo: "hackforla/CivicTechJobs",
            url: "https://github.com/hackforla/CivicTechJobs/pull/400",
          },
          {
            kind: "pr",
            title: "Dry the global page layout",
            repo: "hackforla/CivicTechJobs",
            url: "https://github.com/hackforla/CivicTechJobs/pull/418",
          },
        ],
      },
      {
        heading: "Login and sign-up forms",
        body: "Built the CivicTechJobs authentication page from Figma, with direct links to login and sign-up, a reusable TextField component and a Tailwind header. Split the forms into their own components and added validations with React Hook Form.",
        artifacts: [
          {
            kind: "pr",
            title: "Add basic validations to Login and Sign Up forms",
            repo: "hackforla/CivicTechJobs",
            url: "https://github.com/hackforla/CivicTechJobs/pull/451",
          },
          {
            kind: "pr",
            title: "Authentication page layout",
            repo: "hackforla/CivicTechJobs",
            url: "https://github.com/hackforla/CivicTechJobs/pull/442",
          },
        ],
      },
      {
        heading: "VRMS forms and Express fixes",
        body: "Built the VRMS project creation form on a Material UI theme drawn from the style guide. Fixed the check-in form by passing the missing user ID, populated project names in the Express events endpoint for its dropdown, and restored worker logic that stopped duplicate recurring events.",
        artifacts: [
          {
            kind: "pr",
            title: "Creating a new project form",
            repo: "hackforla/VRMS",
            url: "https://github.com/hackforla/VRMS/pull/1325",
          },
          {
            kind: "pr",
            title: "Add project name to dropdown and fix check-in bug",
            repo: "hackforla/VRMS",
            url: "https://github.com/hackforla/VRMS/pull/1375",
          },
          {
            kind: "pr",
            title: "Fix meeting check in",
            repo: "hackforla/VRMS",
            url: "https://github.com/hackforla/VRMS/pull/1357",
          },
        ],
      },
      {
        heading: "Contributor onboarding and tooling",
        body: "Moved VRMS setup instructions into a CONTRIBUTING guide with a pull request template, and added a GitHub Actions workflow that comments review commands on every new pull request. Replaced CivicTechJobs alias scripts with a Makefile.",
        artifacts: [
          {
            kind: "pr",
            title: "Add a CONTRIBUTING.md file and pull request template",
            repo: "hackforla/VRMS",
            url: "https://github.com/hackforla/VRMS/pull/1294",
          },
          {
            kind: "pr",
            title: "Github Actions: Adding helpful comment with commands for PR review",
            repo: "hackforla/VRMS",
            url: "https://github.com/hackforla/VRMS/pull/1300",
          },
          {
            kind: "pr",
            title: "Impliment Makefile",
            repo: "hackforla/CivicTechJobs",
            url: "https://github.com/hackforla/CivicTechJobs/pull/422",
          },
        ],
      },
    ],
    resumeBullets: [
      "Implemented Figma designs using React, TypeScript, and Sass for volunteer matching platform",
      "Built front-end forms and fixed Express server bugs for a volunteer relationship management system",
      "Streamlined developer onboarding with a contributor guide, PR template, and GitHub Actions review workflow",
    ],
  },
} satisfies Role;
