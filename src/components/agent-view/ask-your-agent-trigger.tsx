"use client";

import { Popover } from "@base-ui/react/popover";
import { ChevronDown } from "lucide-react";
import { AgentIcon } from "@/components/agent-view/agent-icon";
import { AgentPromptActions, AgentPromptText } from "@/components/agent-view/agent-prompt-actions";
import { popoverClass } from "@/components/class-names";
import { cn } from "@/lib/utils";

export function AskYourAgentTrigger() {
  return (
    <Popover.Root>
      <Popover.Trigger className="group inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[9px] border border-foreground/20 pr-2 pl-2.5 text-[13px] font-medium whitespace-nowrap transition-colors hover:border-foreground/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-popup-open:border-foreground/40 data-popup-open:bg-secondary">
        <AgentIcon className="size-4" />
        Ask your agent
        <ChevronDown className="size-4 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-popup-open:rotate-180 motion-reduce:transition-none" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={8} collisionPadding={16} className="z-[60]">
          <Popover.Popup className={cn(popoverClass, "w-[min(24rem,var(--available-width))] space-y-4")}>
            <Popover.Title className="sr-only">Ask your agent about me</Popover.Title>
            <AgentPromptText />
            <AgentPromptActions />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
