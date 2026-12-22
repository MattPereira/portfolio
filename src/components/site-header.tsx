"use client";

import Link from "next/link";
import { MobileNav } from "@/components/mobile-nav";
import { MpLogo } from "@/components/mp-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { owner, resumeUrl, sections } from "@/content/site";
import { useActiveNav, type NavId } from "@/lib/use-active-nav";
import { cn } from "@/lib/utils";

const links: { id: NavId; label: string; href: string }[] = [
  ...sections.map(({ id, label }) => ({ id, label, href: `/#${id}` })),
  { id: "resume", label: "Resume", href: resumeUrl },
];

const linkClass =
  "transition-colors hover:text-muted-foreground dark:hover:text-primary outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring";

const underlineClass =
  "after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:bg-primary after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:after:transition-none";

export function SiteHeader() {
  const active = useActiveNav();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur print:hidden">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4">
        <div className="lg:hidden">
          <MobileNav />
        </div>
        <Link href="/" aria-label={`${owner.name}, home`} className={cn("justify-self-start", linkClass)}>
          <MpLogo className="-ml-px h-[34px] w-auto" />
        </Link>
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {links.map(({ id, label, href }) => {
              const isActive = id === active;
              return (
                <li key={id}>
                  <Link
                    href={href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative flex h-16 items-center text-xl font-semibold tracking-[-0.02em]",
                      underlineClass,
                      !isActive && "after:scale-x-0",
                      linkClass,
                      active !== undefined && !isActive && "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="justify-self-end">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
