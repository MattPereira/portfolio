"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle theme"
      className="cursor-pointer hover:bg-transparent hover:text-muted-foreground dark:hover:bg-transparent dark:hover:text-primary"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-6 dark:hidden" />
      <Moon className="hidden size-6 dark:block" />
    </Button>
  );
}
