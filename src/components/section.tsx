import type { ReactNode } from "react";

export function Section({
  id,
  title,
  action,
  children,
}: {
  id: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-b py-12 last:border-b-0 even:bg-band lg:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-heading text-3xl sm:text-4xl">{title}</h2>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
