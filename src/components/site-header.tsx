import Link from "next/link";
import { resumeUrl, sections } from "@/content/site";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  // Yellow primary text is ~1.6:1 on the light background, so light mode hovers to muted instead.
  const linkClassName = "font-heading text-2xl hover:text-muted-foreground dark:hover:text-primary";

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <MobileNav />

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <Link href={`/#${id}`} className={linkClassName}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={resumeUrl} target="_blank" rel="noreferrer" className={linkClassName}>
                Resume
              </a>
            </li>
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
