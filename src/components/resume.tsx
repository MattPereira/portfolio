import type { ReactNode } from "react";
import { credentials } from "@/content/credentials";
import { resume } from "@/content/resume";
import { owner, siteUrl, socials } from "@/content/site";
import type { DetailLink } from "@/content/types";
import { formatResumeDates } from "@/lib/dates";
import { parseInlineLinks } from "@/lib/inline-links";

const linkClassName = "underline decoration-foreground/30 underline-offset-2 hover:decoration-primary";

const contactLinks: DetailLink[] = [
  ...socials.map(({ label, href }) => ({ label, url: href })),
  { label: "Portfolio", url: siteUrl },
];

function ExternalLink({ link }: { link: DetailLink }) {
  return (
    <a href={link.url} target="_blank" rel="noreferrer" className={linkClassName}>
      {link.label}
    </a>
  );
}

function Separated({ items }: { items: ReactNode[] }) {
  return items.map((item, i) => (
    <span key={i}>
      {i > 0 && " | "}
      {item}
    </span>
  ));
}

function InlineLinks({ markdown }: { markdown: string }) {
  return parseInlineLinks(markdown).map(({ text, url }, i) =>
    url === undefined ? text : <ExternalLink key={i} link={{ label: text, url }} />,
  );
}

function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="list-disc pl-5">
      {bullets.map(bullet => (
        <li key={bullet}>
          <InlineLinks markdown={bullet} />
        </li>
      ))}
    </ul>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="border-b border-foreground/40 pb-0.5 text-[15px] font-bold uppercase">{title}</h2>
      <div className="mt-1.5 space-y-2">{children}</div>
    </section>
  );
}

function Entry({ heading, bullets }: { heading: ReactNode[]; bullets: string[] }) {
  return (
    <div>
      <h3 className="font-semibold">
        <Separated items={heading} />
      </h3>
      <Bullets bullets={bullets} />
    </div>
  );
}

export function Resume() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 text-[14px] leading-snug lg:py-16">
      <header className="border-b border-foreground/40 pb-1">
        <h1 className="text-[22px]">
          <strong>{owner.name}</strong> | {owner.headline}
        </h1>
        <p>
          <Separated items={[...contactLinks.map(link => <ExternalLink key={link.url} link={link} />), owner.location]} />
        </p>
      </header>

      <p className="mt-3">{resume.summary}</p>

      <ResumeSection title="Experience">
        {resume.experience.map(({ role, bullets }) => (
          <Entry key={role.slug} heading={[role.title, role.employer, formatResumeDates(role)]} bullets={bullets} />
        ))}
      </ResumeSection>

      <ResumeSection title="Projects">
        {resume.projects.map(({ project, links, bullets }) => (
          <Entry
            key={project.slug}
            heading={[
              project.title,
              ...[{ label: "GitHub", url: `https://github.com/${project.repo}` }, ...links].map(link => (
                <ExternalLink key={link.url} link={link} />
              )),
            ]}
            bullets={bullets}
          />
        ))}
      </ResumeSection>

      <ResumeSection title="Skills">
        <Bullets bullets={resume.skills} />
      </ResumeSection>

      <ResumeSection title="Education">
        {credentials.map(credential => (
          <Entry
            key={credential.slug}
            heading={[
              credential.title,
              credential.url === null ? (
                credential.institution
              ) : (
                <ExternalLink link={{ label: credential.institution, url: credential.url }} />
              ),
              formatResumeDates(credential),
            ]}
            bullets={credential.bullets}
          />
        ))}
      </ResumeSection>
    </article>
  );
}
