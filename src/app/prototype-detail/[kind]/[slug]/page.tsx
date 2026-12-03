// PROTOTYPE — throwaway Detail Page route for ticket #13.

import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PrototypeDetail, detailVariants } from "@/components/prototype-detail";
import { findDetail } from "@/components/prototype-detail-data";
import { PrototypeSwitcher } from "@/components/prototype-switcher";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ kind: string; slug: string }>;
  searchParams: Promise<{ variant?: string }>;
}) {
  const { kind, slug } = await params;
  const variant = (await searchParams).variant ?? "a";
  const d = findDetail(kind, slug);
  if (!d) notFound();

  return (
    <>
      <PrototypeDetail d={d} variant={variant} />
      <Suspense>
        <PrototypeSwitcher variants={detailVariants} />
      </Suspense>
    </>
  );
}
