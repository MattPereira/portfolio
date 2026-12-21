import type { DetailPageInput, IndexContent } from "../index";

export const siteUrl = "https://owner.example";

export const sentinels = {
  resumeBullet: "SENTINEL_RESUME_BULLET",
  logo: "/content/SENTINEL_LOGO.png",
  thumbnail: "/content/SENTINEL_THUMBNAIL.png",
  stars: 987654321,
};

const detail = {
  subtitle: "Subtitle",
  links: [
    { label: "acme.example", url: "https://acme.example" },
    { label: "GitHub", url: "https://github.com/acme" },
  ],
  lede: "Lede.",
  stack: ["TypeScript", "Solidity"],
  highlights: [
    {
      heading: "Faster builds",
      body: "Cut build time in half.",
      artifacts: [
        { kind: "pr" as const, title: "Cache the build", repo: "acme/widgets", url: "https://github.com/acme/widgets/pull/1" },
        { kind: "commit" as const, title: "Drop a slow step", repo: "acme/widgets", url: "https://github.com/acme/widgets/commit/abc" },
      ],
    },
    {
      heading: "A new repo",
      body: "Started the gadget service.",
      artifacts: [{ kind: "repo" as const, title: "acme/gadgets", repo: "acme/gadgets", url: "https://github.com/acme/gadgets" }],
    },
  ],
  resumeBullets: [sentinels.resumeBullet],
};

const roleWithDetailPage = {
  slug: "acme",
  title: "Software Engineer",
  employer: "Acme",
  location: "Remote",
  logo: { src: sentinels.logo, alt: "Acme logo" },
  summary: "Built the widget pipeline.",
  start: "2024-06",
  end: null,
  repos: ["acme/widgets"],
  detail,
};

const roleWithoutDetailPage = {
  slug: "initech",
  title: "Developer",
  employer: "Initech",
  location: "Austin, TX",
  logo: { src: sentinels.logo, alt: "Initech logo" },
  summary: "Maintained TPS reports.",
  start: "2022-01",
  end: "2023-11",
  repos: [],
};

const project = {
  slug: "gizmo",
  title: "Gizmo",
  summary: "A gizmo for golf clubs.",
  start: "2023-05",
  end: null,
  repo: "owner/gizmo",
  url: "https://github.com/owner/gizmo",
  thumbnail: { light: sentinels.thumbnail, dark: sentinels.thumbnail },
  showStars: true,
  stars: sentinels.stars,
  detail,
};

const video = {
  slug: "intro",
  title: "Intro to Gizmo",
  description: "A tour of the gizmo",
  url: "https://video.example/intro",
  thumbnail: sentinels.thumbnail,
};

const hackathonWin = {
  slug: "hackfest",
  title: "Hackfest Bounty Winner",
  date: "Feb 2024",
  links: [
    { label: "Github", url: "https://github.com/owner/hackfest" },
    { label: "Devfolio", url: "https://devfolio.example/hackfest" },
  ],
  repoName: "hackfest",
  thumbnail: { light: sentinels.thumbnail, dark: sentinels.thumbnail },
};

const credential = {
  slug: "bootcamp",
  title: "Software Engineering Certification",
  institution: "Bootcamp",
  logo: { src: sentinels.logo, alt: "Bootcamp logo" },
  bullets: ["Completed a 700 hour course.", "Shipped a capstone."],
  start: "2022-01",
  end: "2022-01",
  url: "https://bootcamp.example",
};

export const content: IndexContent = {
  sections: [
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "videos", label: "Videos" },
    { id: "hackathons", label: "Hackathons" },
    { id: "education", label: "Education" },
  ],
  owner: { name: "Ada Owner", headline: "Staff Engineer", tagline: "Engineer focused on tight feedback loops.", location: "Springfield, IL" },
  resumePdfUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/owner" },
    { label: "LinkedIn", href: "https://linkedin.example/owner" },
    { label: "Email", href: "mailto:ada@owner.example" },
  ],
  jobSearch: {
    facts: [{ label: "Level", value: "Staff" }],
    targetRoles: ["Widget Engineer", "Gadget Engineer"],
    superpowers: ["Ships widgets"],
    excitingWork: ["Building gadgets"],
  },
  roles: [roleWithDetailPage, roleWithoutDetailPage],
  projects: [project],
  videos: [video],
  videosPlaylistUrl: "https://video.example/playlist",
  hackathonWins: [hackathonWin],
  credentials: [credential],
};

export const detailPages: DetailPageInput[] = [
  { kind: "role", role: roleWithDetailPage },
  { kind: "project", project },
];
