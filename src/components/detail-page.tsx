import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { monoLabelClass, primaryButtonClass, secondaryButtonClass } from "@/components/class-names";
import type { CodeArtifact, Detail } from "@/content/types";

interface DetailPageProps {
  icon: ReactNode;
  /** E.g. `Role · Jun 2024 – Apr 2026` or `Project`. */
  meta: string;
  title: string;
  detail: Detail;
}

export function DetailPage({ icon, meta, title, detail }: DetailPageProps) {
  return (
    <article>
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {icon}
            <div className="space-y-3">
              <p className={monoLabelClass}>{meta}</p>
              <h1 className="font-heading text-4xl sm:text-5xl">{title}</h1>
              <p className="text-xl text-foreground/70">{detail.subtitle}</p>
            </div>
          </div>
          {detail.links.length > 0 && (
            // Stretched column: every button takes the widest one's width.
            <div className="flex shrink-0 flex-col gap-3 sm:w-max">
              {detail.links.map((link, i) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`${i === 0 ? primaryButtonClass : secondaryButtonClass} justify-center`}
                >
                  {link.label} <ArrowUpRight className="size-4" />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12 lg:py-16">
        {/* Paragraphs keep a readable line length; the artifact lists span the container. */}
        <p className="max-w-4xl text-[19px] leading-[1.6] text-foreground/70">{detail.lede}</p>
        <p className="mt-4 text-sm text-muted-foreground">{detail.stack.join(" · ")}</p>

        <div className="mt-12 space-y-12">
          {detail.highlights.map(highlight => (
            <section key={highlight.heading} className="space-y-4">
              <h2 className="font-heading text-2xl">{highlight.heading}</h2>
              <p className="max-w-4xl text-[17px] leading-[1.75] text-foreground/85">{highlight.body}</p>
              <ul className="space-y-2">
                {highlight.artifacts.map(artifact => (
                  <li key={artifact.url}>
                    <ArtifactLink artifact={artifact} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

function ArtifactLink({ artifact }: { artifact: CodeArtifact }) {
  return (
    <a
      href={artifact.url}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-[9px] border bg-card px-3 py-2 text-[15px] hover:border-foreground/30"
    >
      <span className="rounded bg-secondary px-1.5 font-mono text-[11px] uppercase">{artifact.kind}</span>
      <span className="min-w-0 flex-1 truncate group-hover:underline">{artifact.title}</span>
      <span className="hidden font-mono text-xs text-muted-foreground sm:inline">{artifact.repo}</span>
      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
    </a>
  );
}
