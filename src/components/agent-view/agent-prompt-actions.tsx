import { ArrowUpRight } from "lucide-react";
import { primaryButtonClass } from "@/components/class-names";
import { CopyButton } from "@/components/copy-button";
import { agentPrompt, agentPromptDestinations } from "@/content/agent-prompt";

const destinationClass =
  "inline-flex h-8 items-center justify-center gap-1 rounded-[9px] border border-foreground/20 px-2.5 text-xs font-medium whitespace-nowrap transition-colors hover:border-foreground/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function AgentPromptText() {
  return <p className="font-mono text-sm leading-[1.75] text-pretty text-muted-foreground wrap-anywhere">{agentPrompt}</p>;
}

export function AgentPromptActions() {
  return (
    <div className="grid gap-2">
      <CopyButton
        text={agentPrompt}
        label="Copy prompt"
        className={`${primaryButtonClass} cursor-pointer justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
        iconClassName="size-4"
      />
      <div className="grid grid-cols-2 gap-2">
        {agentPromptDestinations.map(({ label, url }) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={destinationClass}>
            {label} <ArrowUpRight className="size-3.5 text-muted-foreground" />
          </a>
        ))}
      </div>
    </div>
  );
}
