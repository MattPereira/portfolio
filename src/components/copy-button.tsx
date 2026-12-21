"use client";

import { Check, Copy } from "lucide-react";
import { useCopy } from "@/lib/use-copy";

interface CopyButtonProps {
  text: string | undefined;
  label: string;
  className: string;
  iconClassName: string;
}

export function CopyButton({ text, label, className, iconClassName }: CopyButtonProps) {
  const { status, copy } = useCopy(text ?? "");
  const Icon = status === "copied" ? Check : Copy;
  return (
    <button type="button" disabled={text === undefined} onClick={copy} className={className}>
      <Icon className={iconClassName} />
      <span aria-live="polite">{{ idle: label, copied: "Copied", failed: "Copy failed" }[status]}</span>
    </button>
  );
}
