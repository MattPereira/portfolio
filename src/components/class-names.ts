export const monoLabelClass = "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground";

const buttonBase = "inline-flex h-[46px] items-center gap-2 rounded-[9px] px-5 text-[15px] transition-colors";

export const primaryButtonClass = `${buttonBase} bg-primary font-bold text-primary-foreground hover:bg-accent`;
export const secondaryButtonClass = `${buttonBase} border border-foreground/20 font-medium hover:border-foreground/40 hover:bg-secondary dark:hover:text-primary`;

export const socialIconButtonClass =
  "size-[46px] rounded-[9px] border border-foreground/20 text-muted-foreground hover:border-foreground/40 hover:bg-secondary hover:text-foreground";

export const linkArrowClass =
  "size-5 shrink-0 transition-colors dark:group-hover:text-primary";
