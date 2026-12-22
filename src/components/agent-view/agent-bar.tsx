"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { agentActionClass } from "@/components/class-names";
import { useAgentView } from "@/components/agent-view/agent-view-provider";
import { AskYourAgentTrigger } from "@/components/agent-view/ask-your-agent-trigger";
import { CopyButton } from "@/components/copy-button";
import { markdownPath } from "@/lib/agent-view";
import { cn } from "@/lib/utils";

export function AgentBar() {
  const { isAgentView, markdown } = useAgentView();
  const path = markdownPath(usePathname());

  if (!isAgentView) return null;

  return (
    <div className="sticky top-16 z-40 border-b bg-band print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <p className="min-w-0 flex-1 truncate font-mono text-[13px]">
          <span className="text-muted-foreground max-sm:hidden">GET </span>
          {path}
          {markdown !== undefined && (
            <span className="text-muted-foreground max-sm:hidden"> · {formatSize(markdown)}</span>
          )}
        </p>
        <div className="flex shrink-0 gap-2">
          <CopyButton key={path} text={markdown} label="Copy" className={agentActionClass} iconClassName="size-3.5" />
          <a href={path} target="_blank" rel="noreferrer" className={cn(agentActionClass, "max-sm:hidden")}>
            Raw <ArrowUpRight className="size-3.5" />
          </a>
          <div className="max-sm:hidden">
            <AskYourAgentTrigger variant="strip" />
          </div>
        </div>
      </div>
    </div>
  );
}

function formatSize(text: string): string {
  return `${(new TextEncoder().encode(text).length / 1024).toFixed(1)} KB`;
}
