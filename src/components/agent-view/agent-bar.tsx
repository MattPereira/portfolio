"use client";

import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { agentActionClass } from "@/components/class-names";
import { useAgentView } from "@/components/agent-view/agent-view-provider";
import { AskYourAgentTrigger } from "@/components/agent-view/ask-your-agent-trigger";
import { HumanAgentSwitch } from "@/components/agent-view/human-agent-switch";
import { CopyButton } from "@/components/copy-button";
import { markdownPath } from "@/lib/agent-view";
import { cn } from "@/lib/utils";

export function AgentBar() {
  const { isAgentView } = useAgentView();

  return (
    <div className={cn("border-b bg-band print:hidden", isAgentView && "sticky top-16 z-40")}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <HumanAgentSwitch />
        {isAgentView ? <MarkdownActions /> : <AskYourAgentTrigger variant="strip" />}
      </div>
    </div>
  );
}

function MarkdownActions() {
  const { markdown } = useAgentView();
  const path = markdownPath(usePathname());

  return (
    <>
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
      </div>
    </>
  );
}

function formatSize(text: string): string {
  return `${(new TextEncoder().encode(text).length / 1024).toFixed(1)} KB`;
}
