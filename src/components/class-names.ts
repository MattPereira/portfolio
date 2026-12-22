export const monoLabelClass = "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground";

const buttonBase = "inline-flex h-[46px] items-center gap-2 rounded-[9px] px-5 text-[15px] transition-colors";

export const primaryButtonClass = `${buttonBase} bg-primary font-bold text-primary-foreground hover:bg-accent`;
export const secondaryButtonClass = `${buttonBase} border border-foreground/20 font-medium hover:border-foreground/40 hover:bg-secondary dark:hover:text-primary`;

export const socialIconButtonClass =
  "size-[46px] rounded-[9px] border border-foreground/20 text-muted-foreground hover:border-foreground/40 hover:bg-secondary hover:text-foreground";

export const agentActionClass =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[9px] border border-foreground/20 px-3 text-xs font-medium transition-colors hover:border-foreground/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

export const popoverClass =
  "origin-(--transform-origin) rounded-[13px] border bg-popover p-4 text-popover-foreground shadow-[0_16px_40px_-16px_rgb(0_0_0/0.28)] outline-none transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none print:hidden";

export const goldTintClass = "bg-primary/35 transition-colors dark:bg-primary/15 dark:text-primary";
