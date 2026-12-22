import { ArrowRight } from "lucide-react";
import { goldTintClass } from "@/components/class-names";
import { cn } from "@/lib/utils";

export function LinkArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        goldTintClass,
        "inline-flex size-8 shrink-0 items-center justify-center rounded-[9px] group-hover:bg-primary dark:group-hover:bg-primary dark:group-hover:text-primary-foreground",
        className,
      )}
    >
      <ArrowRight className="size-4" />
    </span>
  );
}
