export type SectionId = "experience" | "projects" | "videos" | "hackathons" | "education";

export interface SectionLink {
  id: SectionId;
  label: string;
}

export type SocialId = "github" | "linkedin" | "twitter" | "telegram" | "email";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

export const siteUrl = "https://matt-pereira.vercel.app";

export const owner = {
  name: "Matt Pereira",
  headline: "Software Engineer",
  tagline:
    "Full stack developer focused on code quality, tight feedback loops, and automating the path from idea to production.",
  photo: "/pfp.png",
} as const;

export const resumeUrl =
  "https://docs.google.com/document/d/1GAvP7iTx6E8Cr7cIe9kg5amQnEYF6r8WjV8-FUUTBrk/edit?usp=sharing";

export const sections: SectionLink[] = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "videos", label: "Videos" },
  { id: "hackathons", label: "Hackathons" },
  { id: "education", label: "Education" },
];

export const socials: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/MattPereira" },
  { id: "twitter", label: "Twitter", href: "https://x.com/ghostinthemiata" },
  { id: "telegram", label: "Telegram", href: "https://t.me/mattpereira" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/-matt-pereira-/" },
  { id: "email", label: "Email", href: "mailto:mattpereira.dev@gmail.com" },
];

export const contactUrl = socials.find(({ id }) => id === "telegram")!.href;

export const siteMetadata = {
  title: owner.name,
  socialTitle: `${owner.name} | ${owner.headline}`,
  description: owner.tagline,
  socialImage: { url: "/thumbnail.png", width: 1200, height: 630, alt: owner.name },
  favicons: [
    { url: "/favicon.svg", type: "image/svg+xml" },
    { url: "/favicon.png", sizes: "256x256", type: "image/png" },
  ],
} as const;
