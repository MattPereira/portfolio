"use client";

import { useAgentView } from "@/components/agent-view/agent-view-provider";
import { cn } from "@/lib/utils";

const options = [
  { label: "Human", isAgent: false, className: "font-sans text-[13px]" },
  { label: "Agent", isAgent: true, className: "font-mono text-[12px]" },
];

export function HumanAgentSwitch() {
  const { isAgentView, setIsAgentView } = useAgentView();

  function choose(isAgent: boolean) {
    if (isAgent === isAgentView) return;
    setIsAgentView(isAgent);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <fieldset aria-label="View this page as" className="relative grid h-8 grid-cols-2 rounded-[9px] border border-foreground/20 p-0.5">
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[7px] bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          isAgentView && "translate-x-full",
        )}
      />
      {options.map(({ label, isAgent, className }) => (
        <button
          key={label}
          type="button"
          aria-pressed={isAgent === isAgentView}
          onClick={() => choose(isAgent)}
          className={cn(
            "relative cursor-pointer rounded-[7px] px-3 font-medium transition-colors outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
            className,
            isAgent === isAgentView ? "text-background" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {label}
        </button>
      ))}
    </fieldset>
  );
}
