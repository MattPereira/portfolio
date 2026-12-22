import { ArrowUpRight } from "lucide-react";
import { primaryButtonClass, secondaryButtonClass } from "@/components/class-names";
import { CopyButton } from "@/components/copy-button";
import { agentPrompt, agentPromptDestinations } from "@/content/agent-prompt";
import { cn } from "@/lib/utils";

const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function AgentPromptText() {
  return <p className="font-mono text-sm leading-[1.75] text-pretty text-muted-foreground wrap-anywhere">{agentPrompt}</p>;
}

export function AgentPromptActions() {
  return (
    <div className="grid gap-2">
      <CopyButton
        text={agentPrompt}
        label="Copy prompt"
        className={`${primaryButtonClass} cursor-pointer justify-center ${focusClass}`}
        iconClassName="size-4"
      />
      <div className="grid grid-cols-2 gap-2">
        {agentPromptDestinations.map(({ name, url }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(secondaryButtonClass, "justify-center gap-1.5 px-2 whitespace-nowrap", focusClass)}
          >
            Ask {name} <ArrowUpRight className="size-4 text-muted-foreground" />
          </a>
        ))}
      </div>
    </div>
  );
}
