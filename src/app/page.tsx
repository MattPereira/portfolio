import { Suspense } from "react";
import { PrototypeSwitcher } from "@/components/prototype-switcher";
import { Experience } from "@/components/sections/experience";
import { Hackathons } from "@/components/sections/hackathons";
import { PrototypeLanding, styleVariants } from "@/components/sections/prototype-landing";
import { Projects } from "@/components/sections/projects";
import { Videos } from "@/components/sections/videos";

// PROTOTYPE (#18): site-wide visual style variants via ?variant=. Never merge.
export default async function Home({ searchParams }: { searchParams: Promise<{ variant?: string }> }) {
  const variant = (await searchParams).variant ?? "a";
  return (
    <>
      <PrototypeLanding variant={variant} />
      <Experience />
      <Projects />
      <Videos />
      <Hackathons />
      <Suspense>
        <PrototypeSwitcher variants={styleVariants} />
      </Suspense>
    </>
  );
}
