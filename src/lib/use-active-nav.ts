"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { sections, type SectionId } from "@/content/site";

export type NavId = SectionId | "home" | "resume";

const readingLineRatio = 0.4;
const maxReadingLine = 400;

function sectionInView(): SectionId | undefined {
  const rendered = sections.flatMap(({ id }) => {
    const element = document.getElementById(id);
    return element !== null && element.getClientRects().length > 0 ? [{ id, element }] : [];
  });
  const isAtPageEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (isAtPageEnd && window.scrollY > 0) return rendered.at(-1)?.id;
  const readingLine = Math.min(window.innerHeight * readingLineRatio, maxReadingLine);
  return rendered.findLast(({ element }) => element.getBoundingClientRect().top <= readingLine)?.id;
}

export function useActiveNav(): NavId | undefined {
  const pathname = usePathname();
  const [section, setSection] = useState<SectionId>();

  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => setSection(sectionInView());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  if (pathname === "/") return section ?? "home";
  if (pathname.startsWith("/roles/")) return "experience";
  if (pathname.startsWith("/projects/")) return "projects";
  if (pathname === "/resume") return "resume";
  return undefined;
}
