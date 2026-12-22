import { ArrowRight } from "lucide-react";
import { compactOutlineClass } from "@/components/class-names";
import { cn } from "@/lib/utils";

export function LinkArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        compactOutlineClass,
        "inline-flex size-8 shrink-0 items-center justify-center group-hover:border-foreground/40 dark:group-hover:text-primary",
        className,
      )}
    >
      <ArrowRight className="size-4" />
    </span>
  );
}
