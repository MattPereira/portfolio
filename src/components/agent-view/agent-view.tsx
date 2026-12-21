"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useAgentView } from "@/components/agent-view/agent-view-provider";
import { HumanAgentSwitch } from "@/components/agent-view/human-agent-switch";
import { CopyButton } from "@/components/copy-button";
import { sections, siteUrl } from "@/content/site";
import { markdownPath, pagePath, parseMarkdownLines, type MarkdownLine } from "@/lib/agent-view";
import type { InlineSegment } from "@/lib/inline-links";

const actionClass =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[9px] border border-foreground/20 px-3 text-xs font-medium transition-colors hover:border-foreground/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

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
  const [markdown, setMarkdown] = useState<string>();
  const [hasFailed, setHasFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchText(path, controller.signal).then(setMarkdown, () => {
      if (!controller.signal.aborted) setHasFailed(true);
    });
    return () => controller.abort();
  }, [path, attempt]);

  useEffect(() => {
    if (markdown === undefined || window.location.hash === "") return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [markdown]);

  function retry() {
    setHasFailed(false);
    setAttempt(attempt + 1);
  }

  return (
    <div className="print:hidden">
      <div className="sticky top-16 z-40 border-b bg-band">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <p className="min-w-0 truncate font-mono text-[13px]">
            <span className="text-muted-foreground max-sm:hidden">GET </span>
            {path}
            {markdown !== undefined && (
              <span className="text-muted-foreground max-sm:hidden"> · {formatSize(markdown)}</span>
            )}
          </p>
          <div className="flex shrink-0 gap-2">
            <HumanAgentSwitch />
            <CopyButton text={markdown} label="Copy" className={actionClass} iconClassName="size-3.5" />
            <a href={path} target="_blank" rel="noreferrer" className={`${actionClass} max-sm:hidden`}>
              Raw <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8 lg:py-12">
        {hasFailed && (
          <div role="alert" className="flex flex-wrap items-center gap-4">
            <p>Couldn’t load {path}.</p>
            <button type="button" onClick={retry} className={actionClass}>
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

async function fetchText(path: string, signal: AbortSignal): Promise<string> {
  const response = await fetch(path, { signal });
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);
  return response.text();
}

function formatSize(text: string): string {
  return `${(new TextEncoder().encode(text).length / 1024).toFixed(1)} KB`;
}
