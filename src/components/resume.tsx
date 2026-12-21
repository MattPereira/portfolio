import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { primaryButtonClass } from "@/components/class-names";
import { credentials } from "@/content/credentials";
import { resume } from "@/content/resume";
import { owner, siteUrl, socials } from "@/content/site";
import { formatResumeDates } from "@/lib/dates";
import { parseInlineLinks } from "@/lib/inline-links";
import { resumeContactLines, resumeProjectLinks, resumeRoleLine, type ResumeLink } from "@/lib/resume-layout";

const linkClassName = "underline decoration-foreground/30 underline-offset-2 hover:decoration-primary";

function ResumeText({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 0 ? part : (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ),
  );
}

function ExternalLink({ link }: { link: ResumeLink }) {
  return (
    <a href={link.url} target="_blank" rel="noreferrer" className={linkClassName}>
      <ResumeText text={link.label} />
    </a>
  );
}

function Separated({ items }: { items: ReactNode[] }) {
  return items.map((item, i) => (
    <span key={i}>
      {i > 0 && " | "}
      {typeof item === "string" ? <ResumeText text={item} /> : item}
    </span>
  ));
}

function InlineLinks({ markdown }: { markdown: string }) {
  return parseInlineLinks(markdown).map(({ text, url }, i) =>
    url === undefined ? <ResumeText key={i} text={text} /> : <ExternalLink key={i} link={{ label: text, url }} />,
  );
}

function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul>
      {bullets.map(bullet => (
        <li key={bullet} className="pl-3 -indent-3">
          {"• "}
          <InlineLinks markdown={bullet} />
        </li>
      ))}
    </ul>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="border-b border-foreground/40 pb-0.5 print:border-accent text-[15px] font-bold uppercase">{title}</h2>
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
    <article data-resume className="mx-auto max-w-4xl px-4 py-12 text-[14px] leading-snug lg:py-16 print:max-w-none print:p-0 print:text-[9.5pt] print:leading-[1.3] print:[text-rendering:geometricPrecision]">
      <a href="/resume.pdf" download className={`${primaryButtonClass} mb-8 print:hidden`}>
        <Download className="size-4" aria-hidden />
        Download PDF
      </a>

      <header className="border-b border-foreground/40 pb-1 print:border-accent">
        <h1 className="text-[22px]">
          <strong>{owner.name}</strong> | <ResumeText text={owner.headline} />
        </h1>
        {resumeContactLines(owner.location, socials, siteUrl).map((line, i) => (
          <p key={i} className="print:whitespace-nowrap">
            <Separated
              items={line.map(contact =>
                typeof contact === "string" ? contact : <ExternalLink key={contact.url} link={contact} />,
              )}
            />
          </p>
        ))}
      </header>

      <p className="mt-3">
        <ResumeText text={resume.summary} />
      </p>

      <ResumeSection title="Experience">
        {resume.experience.map(({ role, bullets }) => (
          <Entry key={role.slug} heading={resumeRoleLine(role)} bullets={bullets} />
        ))}
      </ResumeSection>

      <ResumeSection title="Projects">
        {resume.projects.map(({ project, links, bullets }) => (
          <Entry
            key={project.slug}
            heading={[
              project.title,
              ...resumeProjectLinks(project.repo, links).map(link => <ExternalLink key={link.url} link={link} />),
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
