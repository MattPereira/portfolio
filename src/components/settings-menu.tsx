"use client";

import type { ReactNode } from "react";
import { Popover } from "@base-ui/react/popover";
import { Bot, Moon, Settings, Sun, User } from "lucide-react";
import { useTheme } from "next-themes";
import { useAgentView } from "@/components/agent-view/agent-view-provider";
import { popoverClass } from "@/components/class-names";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const title = "Display settings";

export function SettingsMenu() {
  return (
    <Popover.Root>
      <Popover.Trigger
        render={<Button variant="ghost" size="icon" aria-label={title} title={title} />}
        className="cursor-pointer hover:bg-transparent hover:text-muted-foreground aria-expanded:bg-transparent dark:hover:bg-transparent dark:hover:text-primary dark:aria-expanded:text-primary"
      >
        <Settings className="size-6" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner side="bottom" align="end" sideOffset={12} collisionPadding={16} className="z-[60]">
          <Popover.Popup className={cn(popoverClass, "w-72 space-y-3")}>
            <Popover.Title className="sr-only">{title}</Popover.Title>
            <ThemeSetting />
            <ViewSetting />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function ThemeSetting() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Setting
      label="Theme"
      isSecondSelected={resolvedTheme === "dark"}
      options={[
        { label: "Light", icon: <Sun />, onSelect: () => setTheme("light") },
        { label: "Dark", icon: <Moon />, onSelect: () => setTheme("dark") },
      ]}
    />
  );
}

function ViewSetting() {
  const { isAgentView, setIsAgentView } = useAgentView();

  function show(isAgent: boolean) {
    if (isAgent === isAgentView) return;
    setIsAgentView(isAgent);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <Setting
      label="Mode"
      isSecondSelected={isAgentView}
      options={[
        { label: "Human", icon: <User />, onSelect: () => show(false) },
        { label: "Agent", icon: <Bot />, onSelect: () => show(true) },
      ]}
    />
  );
}

interface Option {
  label: string;
  icon: ReactNode;
  onSelect: () => void;
}

function Setting({ label, options, isSecondSelected }: { label: string; options: [Option, Option]; isSecondSelected: boolean }) {
  return (
    <fieldset aria-label={label} className="flex items-center justify-between gap-4">
      <span aria-hidden className="text-sm text-muted-foreground">
        {label}
      </span>
      <div className="relative grid h-9 w-48 shrink-0 grid-cols-2 rounded-[9px] border border-foreground/20 p-0.5">
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[7px] bg-foreground/15 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
            isSecondSelected && "translate-x-full",
          )}
        />
        {options.map((option, i) => {
          const isSelected = (i === 1) === isSecondSelected;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isSelected}
              onClick={option.onSelect}
              className={cn(
                "relative flex cursor-pointer items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-4",
                isSelected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.icon}
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
