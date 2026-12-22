"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { primaryButtonClass, socialIconButtonClass } from "@/components/class-names";
import { SocialLinks } from "@/components/social-links";
import { contactUrl, owner, resumeUrl, sections } from "@/content/site";
import { cn } from "@/lib/utils";

const linkClassName =
  "flex w-full items-center justify-between py-2 font-heading text-2xl text-left hover:text-muted-foreground dark:hover:text-primary";
const arrowClassName = "size-5 text-muted-foreground";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const pendingSectionId = useRef<string | null>(null);

  function goToSection(id: string) {
    pendingSectionId.current = id;
    setOpen(false);
  }

  function scrollToPendingSection(isOpen: boolean) {
    const id = pendingSectionId.current;
    if (isOpen || id === null) return;
    pendingSectionId.current = null;
    const section = document.getElementById(id);
    if (section === null) router.push(`/#${id}`);
    else section.scrollIntoView({ behavior: "smooth" });
  }

  const close = () => setOpen(false);

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={scrollToPendingSection}
      swipeDirection="up"
      showSwipeHandle
    >
      <DrawerTrigger
        render={<Button variant="ghost" size="icon" aria-label="Open menu" />}
        className="lg:hidden"
      >
        <Menu className="size-6" />
      </DrawerTrigger>

      <DrawerContent>
        <div className="box-content flex h-16 shrink-0 items-center justify-between border-b px-4 pt-[env(safe-area-inset-top)]">
          <DrawerTitle className="text-2xl font-bold">{owner.name}</DrawerTitle>
          <DrawerClose render={<Button variant="ghost" size="icon" aria-label="Close menu" />}>
            <X className="size-6" />
          </DrawerClose>
        </div>

        <nav aria-label="Sections" className="px-4 py-3">
          <ul>
            {[{ id: "landing", label: "Home" }, ...sections].map(({ id, label }) => (
              <li key={id}>
                <button type="button" className={linkClassName} onClick={() => goToSection(id)}>
                  {label}
                  <ArrowRight className={arrowClassName} />
                </button>
              </li>
            ))}
            <li>
              <Link href={resumeUrl} className={linkClassName} onClick={close}>
                Resume
                <ArrowRight className={arrowClassName} />
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 border-t px-4 py-4">
          <a
            href={contactUrl}
            target="_blank"
            rel="noreferrer"
            onClick={close}
            className={cn(primaryButtonClass, "flex-1 justify-center")}
          >
            Message me
          </a>
          <SocialLinks exclude={["telegram"]} iconClassName="size-6" linkClassName={socialIconButtonClass} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
