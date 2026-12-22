"use client";

import { useSyncExternalStore } from "react";
import { Popover } from "@base-ui/react/popover";
import { ChevronDown } from "lucide-react";
import { AgentIcon } from "@/components/agent-view/agent-icon";
import { AgentPromptActions, AgentPromptText } from "@/components/agent-view/agent-prompt-actions";
import { socialIconButtonClass } from "@/components/class-names";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { cn } from "@/lib/utils";

const title = "Ask your agent about me";

const focusClass = "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const triggers = {
  strip: {
    align: "end",
    className: cn(
      "group inline-flex h-8 items-center gap-1.5 rounded-[9px] border border-foreground/20 pr-2 pl-2.5 text-[13px] font-medium whitespace-nowrap transition-colors hover:border-foreground/40 hover:bg-secondary data-popup-open:border-foreground/40 data-popup-open:bg-secondary",
      focusClass,
    ),
  },
  hero: {
    align: "start",
    className: cn(
      socialIconButtonClass,
      "inline-flex shrink-0 items-center justify-center transition-colors data-popup-open:border-foreground/40 data-popup-open:bg-secondary data-popup-open:text-foreground",
      focusClass,
    ),
  },
} as const;

type TriggerVariant = keyof typeof triggers;

function TriggerContent({ variant }: { variant: TriggerVariant }) {
  if (variant === "hero") return <AgentIcon className="size-6" />;
  return (
    <>
      <AgentIcon className="size-4" />
      <span>
        Ask your agent<span className="hidden sm:inline"> about me</span>
      </span>
      <ChevronDown className="size-4 text-muted-foreground transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-popup-open:rotate-180 motion-reduce:transition-none" />
    </>
  );
}

function triggerProps(variant: TriggerVariant) {
  const { className } = triggers[variant];
  return variant === "hero" ? { className, title, "aria-label": title } : { className };
}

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

export function AskYourAgentTrigger({ variant }: { variant: TriggerVariant }) {
  return useIsWide() ? <PromptPopover variant={variant} /> : <PromptDrawer variant={variant} />;
}

function PromptPopover({ variant }: { variant: TriggerVariant }) {
  return (
    <Popover.Root>
      <Popover.Trigger {...triggerProps(variant)}>
        <TriggerContent variant={variant} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align={triggers[variant].align} sideOffset={8} collisionPadding={16} className="z-[60]">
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

function PromptDrawer({ variant }: { variant: TriggerVariant }) {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger {...triggerProps(variant)}>
        <TriggerContent variant={variant} />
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
