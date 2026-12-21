import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { primaryButtonClass } from "@/components/class-names";
import { credentials } from "@/content/credentials";
import { resume } from "@/content/resume";
import { owner, resumePdfUrl, siteUrl, socials } from "@/content/site";
import { parseInlineLinks } from "@/lib/inline-links";
import {
  resumeContactLines,
  resumeCredentialLine,
  resumeProjectLine,
  resumeRoleLine,
  type ResumeLink,
  type ResumeLinePart,
} from "@/lib/resume-layout";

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

function Separated({ parts, screenSeparator }: { parts: ResumeLinePart[]; screenSeparator?: string }) {
  return parts.map((part, i) => (
    <span key={i}>
      {i > 0 && (
        <>
          <span className="screen:hidden"> | </span>
          {screenSeparator && (
            <span aria-hidden className="hidden screen:inline">
              {screenSeparator}
            </span>
          )}
        </>
      )}
      {typeof part === "string" ? <ResumeText text={part} /> : <ExternalLink link={part} />}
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
    <ul className="screen:mt-2 screen:max-w-4xl screen:space-y-1.5">
      {bullets.map(bullet => (
        <li key={bullet} className="pl-3 -indent-3 screen:pl-[1.1em] screen:-indent-[1.1em] screen:text-foreground/85">
          <span className="screen:inline-block screen:w-[1.1em] screen:indent-0 screen:text-muted-foreground">{"• "}</span>
          <InlineLinks markdown={bullet} />
        </li>
      ))}
    </ul>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4 screen:mt-14">
      <h2 className="border-b border-foreground/40 pb-0.5 print:border-accent text-[15px] font-bold uppercase screen:font-heading screen:border-border screen:pb-3 screen:text-2xl screen:normal-case">
        {title}
      </h2>
      <div className="mt-1.5 space-y-2 screen:mt-6 screen:space-y-8">{children}</div>
    </section>
  );
}

function Entry({ heading: [title, ...meta], bullets }: { heading: ResumeLinePart[]; bullets: string[] }) {
  return (
    <div>
      <h3 className="font-semibold">
        <span className="screen:block screen:text-lg screen:leading-snug">
          <Separated parts={[title]} />
        </span>
        <span className="screen:hidden"> | </span>
        <span className="screen:mt-1 screen:block screen:text-[15px] screen:font-normal screen:text-muted-foreground">
          <Separated parts={meta} screenSeparator=" · " />
        </span>
      </h3>
      <Bullets bullets={bullets} />
    </div>
  );
}

export function Resume() {
  return (
    <article data-resume className="mx-auto max-w-4xl px-4 py-12 text-[14px] leading-snug lg:py-16 print:max-w-none print:p-0 print:text-[9.5pt] print:leading-[1.3] print:[text-rendering:geometricPrecision] screen:max-w-6xl screen:text-[16px] screen:leading-[1.65] screen:sm:text-[17px]">
      <header className="border-b border-foreground/40 pb-1 print:border-accent screen:flex screen:flex-col screen:gap-8 screen:border-border screen:pb-10 screen:sm:flex-row screen:sm:items-end screen:sm:justify-between">
        <div>
          <h1 className="text-[22px] screen:text-4xl screen:leading-tight screen:sm:text-5xl">
            <strong className="screen:font-heading">{owner.name}</strong>
            <span className="screen:hidden"> | </span>
            <span className="screen:mt-2 screen:block screen:text-xl screen:text-foreground/70">
              <ResumeText text={owner.headline} />
            </span>
          </h1>
          <div className="screen:mt-6 screen:flex screen:flex-wrap screen:gap-x-5 screen:gap-y-1.5 screen:text-[15px] screen:text-foreground/70">
            {resumeContactLines(owner.location, socials, siteUrl).map((line, i) => (
              <p key={i} className="print:whitespace-nowrap screen:contents">
                <Separated parts={line} />
              </p>
            ))}
          </div>
        </div>
        <a href={resumePdfUrl} download className={`${primaryButtonClass} shrink-0 justify-center print:hidden`}>
          <Download className="size-4" aria-hidden />
          Download PDF
        </a>
      </header>

      <p className="mt-3 screen:mt-10 screen:max-w-4xl screen:text-[19px] screen:leading-[1.6] screen:text-foreground/70">
        <ResumeText text={resume.summary} />
      </p>

      <ResumeSection title="Experience">
        {resume.experience.map(({ role, bullets }) => (
          <Entry key={role.slug} heading={resumeRoleLine(role)} bullets={bullets} />
        ))}
      </ResumeSection>

      <ResumeSection title="Projects">
        {resume.projects.map(({ project, links, bullets }) => (
          <Entry key={project.slug} heading={resumeProjectLine(project, links)} bullets={bullets} />
        ))}
      </ResumeSection>

      <ResumeSection title="Skills">
        <Bullets bullets={resume.skills} />
      </ResumeSection>

      <ResumeSection title="Education">
        {credentials.map(credential => (
          <Entry key={credential.slug} heading={resumeCredentialLine(credential)} bullets={credential.bullets} />
        ))}
      </ResumeSection>
    </article>
  );
}
