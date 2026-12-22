"use client";

import { useSyncExternalStore } from "react";
import { Popover } from "@base-ui/react/popover";
import { ChevronDown } from "lucide-react";
import { AgentPromptActions, AgentPromptText } from "@/components/agent-view/agent-prompt-actions";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";

const title = "Ask your agent about me";

const triggerClass =
  "group inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[9px] text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground data-popup-open:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const chevron = (
  <ChevronDown className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-popup-open:rotate-180 motion-reduce:transition-none" />
);

const wideQuery = "(min-width: 640px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(wideQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useIsWide() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(wideQuery).matches,
    () => true,
  );
}

export function AskYourAgentTrigger() {
  return useIsWide() ? <PromptPopover /> : <PromptDrawer />;
}

function PromptPopover() {
  return (
    <Popover.Root>
      <Popover.Trigger className={triggerClass}>
        {title} {chevron}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={8} collisionPadding={16} className="z-[60]">
          <Popover.Popup className="w-[min(24rem,var(--available-width))] origin-(--transform-origin) space-y-4 rounded-[13px] border bg-popover p-4 text-popover-foreground shadow-[0_16px_40px_-16px_rgb(0_0_0/0.28)] outline-none transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none print:hidden">
            <Popover.Title className="sr-only">{title}</Popover.Title>
            <AgentPromptText />
            <AgentPromptActions />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function PromptDrawer() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger className={triggerClass}>
        {title} {chevron}
      </DrawerTrigger>
      <DrawerContent>
        <div className="space-y-4 px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <DrawerTitle className="font-heading text-2xl">{title}</DrawerTitle>
          <AgentPromptText />
          <AgentPromptActions />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
