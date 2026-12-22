import Link from "next/link";
import type { ReactNode } from "react";
import { monoLabelClass } from "@/components/class-names";
import { DateLabel } from "@/components/date-label";
import { LinkArrow } from "@/components/link-arrow";
import { LogoMedia } from "@/components/list-row";
import type { Logo } from "@/content/types";
import type { DateRange } from "@/lib/dates";
import { cn } from "@/lib/utils";

interface DatedRowProps {
  logo: Logo;
  title: string;
  organization: string;
  dates: DateRange;
  children: ReactNode;
}

type DatedRowLinkProps =
  | { href?: string; organizationHref?: never }
  | { href?: never; organizationHref?: string };

const rowClass = "grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 p-4 sm:p-6 md:flex md:gap-6";
const linkClass = cn(
  rowClass,
  "group transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
);
const separatorClippedWhenWrappedClass = "relative md:before:absolute md:before:left-1.5 md:before:content-['·']";
const organizationClass = cn(separatorClippedWhenWrappedClass, "pl-4 text-base font-normal text-foreground/70");
const organizationLinkClass =
  "underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-primary";

export function DatedRow({ logo, title, organization, dates, href, organizationHref, children }: DatedRowProps & DatedRowLinkProps) {
  const content = (
    <>
      <LogoMedia logo={logo} />
      <div className="contents md:block md:min-w-0 md:flex-1">
        <h3 className="md:overflow-hidden text-lg font-bold leading-snug sm:text-xl sm:leading-snug">
          <span className="-ml-4 flex flex-col md:flex-row md:flex-wrap md:items-baseline">
            <span className="pl-4 group-hover:underline">{title}</span>
            <span className={organizationClass}>
              {organizationHref === undefined ? (
                organization
              ) : (
                <a href={organizationHref} target="_blank" rel="noreferrer" className={organizationLinkClass}>
                  {organization}
                </a>
              )}
            </span>
          </span>
        </h3>
        <div className="col-span-full text-pretty text-base text-foreground/70 md:mt-1">{children}</div>
      </div>
      <p className={cn(monoLabelClass, "col-span-full shrink-0 whitespace-nowrap")}>
        <DateLabel dates={dates} />
      </p>
    </>
  );

  if (href === undefined) return <li className={rowClass}>{content}</li>;

  return (
    <li>
      <Link href={href} className={linkClass}>
        {content}
        <LinkArrow className="col-start-3 row-start-1" />
      </Link>
    </li>
  );
}
