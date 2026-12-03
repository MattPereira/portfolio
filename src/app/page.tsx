import { Suspense } from "react";
import { PrototypeSwitcher } from "@/components/prototype-switcher";
import { PrototypeLanding } from "@/components/sections/prototype-landing";
import { PrototypeSections, layoutVariants } from "@/components/sections/prototype-sections";

// PROTOTYPE (#13): Section layout variants via ?variant=, on style D from #18. Never merge.
export default async function Home({ searchParams }: { searchParams: Promise<{ variant?: string }> }) {
  const variant = (await searchParams).variant ?? "a";
  return (
    <>
      <PrototypeLanding variant="d" />
      <PrototypeSections variant={variant} />
      <Suspense>
        <PrototypeSwitcher variants={layoutVariants} />
      </Suspense>
    </>
  );
}
