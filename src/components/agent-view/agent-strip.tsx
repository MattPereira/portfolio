import { ArrowDown } from "lucide-react";
import { HumanAgentSwitch } from "@/components/agent-view/human-agent-switch";

export function AgentStrip() {
  return (
    <div className="border-b bg-band print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <HumanAgentSwitch />
        <a
          href="#ask-your-agent"
          className="inline-flex h-8 items-center gap-1.5 rounded-[9px] text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Ask your agent about me <ArrowDown className="size-4" />
        </a>
      </div>
    </div>
  );
}
