"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { agentActionClass } from "@/components/class-names";
import { useAgentView } from "@/components/agent-view/agent-view-provider";
import { sections, siteUrl } from "@/content/site";
import { markdownPath, pagePath, parseMarkdownLines, type MarkdownLine } from "@/lib/agent-view";
import type { InlineSegment } from "@/lib/inline-links";

export function AgentViewSwap({ children }: { children: ReactNode }) {
  const { isAgentView } = useAgentView();
  const path = markdownPath(usePathname());

  return (
    <>
      {isAgentView && <AgentView key={path} path={path} />}
      <div className={isAgentView ? "screen:hidden" : undefined}>{children}</div>
    </>
  );
}

function AgentView({ path }: { path: string }) {
  const { markdown, hasFailed, retry } = useAgentView();

  useEffect(() => {
    if (markdown === undefined || window.location.hash === "") return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [markdown]);

  return (
    <div className="print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-8 lg:py-12">
        {hasFailed && (
          <div role="alert" className="flex flex-wrap items-center gap-4">
            <p>Couldn’t load {path}.</p>
            <button type="button" onClick={retry} className={agentActionClass}>
              Try again
            </button>
          </div>
        )}
        {!hasFailed && markdown === undefined && <p className="text-muted-foreground">Loading {path}…</p>}
        {markdown !== undefined && (
          <div className="font-mono text-[13px] leading-[1.75] motion-safe:animate-agent-reveal sm:text-sm sm:leading-[1.75]">
            {parseMarkdownLines(markdown).map((line, i) => (
              <Line key={i} line={line} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Line({ line: { segments, heading, hangingIndent } }: { line: MarkdownLine }) {
  return (
    <div
      id={sections.find(({ label }) => label === heading)?.id}
      className={`min-h-[1lh] scroll-mt-36 whitespace-pre-wrap wrap-anywhere ${heading ? "font-bold" : "text-foreground/80"}`}
      style={hangingIndent ? { paddingLeft: `${hangingIndent}ch`, textIndent: `-${hangingIndent}ch` } : undefined}
    >
      {segments.map((segment, i) => (
        <Segment key={i} segment={segment} />
      ))}
    </div>
  );
}

function Segment({ segment: { text, url } }: { segment: InlineSegment }) {
  if (url === undefined) return text;
  const page = pagePath(url, siteUrl);
  const className =
    "text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring";
  return (
    <>
      [
      {page === undefined ? (
        <a href={url} target="_blank" rel="noreferrer" className={className}>
          {text}
        </a>
      ) : (
        <Link href={page} className={className}>
          {text}
        </Link>
      )}
      ]<span className="text-muted-foreground">({url})</span>
    </>
  );
}
