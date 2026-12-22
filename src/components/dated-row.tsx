import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { monoLabelClass } from "@/components/class-names";
import { LogoMedia, type RowLink } from "@/components/list-row";
import type { Logo } from "@/content/types";
import { type DateRange, formatDates, formatYearMonth } from "@/lib/dates";
import { cn } from "@/lib/utils";

interface DatedRowProps {
  logo: Logo;
  title: string;
  organization: string;
  dates: DateRange;
  link?: RowLink;
  children: ReactNode;
}

const rowClass = "grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 p-4 sm:p-5 md:flex md:gap-5";
const linkClass = cn(
  rowClass,
  "group transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
);
const separatorClippedWhenWrappedClass = "relative md:before:absolute md:before:left-1.5 md:before:content-['·']";
const organizationClass = cn(separatorClippedWhenWrappedClass, "pl-4 text-base font-normal text-foreground/70");
const arrowClass =
  "col-start-3 row-start-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground dark:group-hover:text-primary";

export function DatedRow({ logo, title, organization, dates, link, children }: DatedRowProps) {
  const content = (
    <>
      <LogoMedia logo={logo} />
      <div className="contents md:block md:min-w-0 md:flex-1">
        <h3 className="overflow-hidden text-lg font-bold leading-snug">
          <span className="-ml-4 flex flex-col md:flex-row md:flex-wrap md:items-baseline">
            <span className="pl-4 group-hover:underline">{title}</span>
            <span className={organizationClass}>{organization}</span>
          </span>
        </h3>
        <div className="col-span-full text-pretty text-[15px] text-foreground/70 md:mt-1">{children}</div>
      </div>
      <p className={cn(monoLabelClass, "col-span-full shrink-0 whitespace-nowrap")}>
        <DateLabel dates={dates} />
      </p>
    </>
  );

  if (link === undefined) {
    return (
      <li className={rowClass}>
        {content}
        <span aria-hidden className="hidden size-5 shrink-0 md:block" />
      </li>
    );
  }

  return (
    <li>
      {link.external ? (
        <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
          {content}
          <ArrowUpRight className={arrowClass} aria-hidden />
        </a>
      ) : (
        <Link href={link.href} className={linkClass}>
          {content}
          <ArrowRight className={arrowClass} aria-hidden />
        </Link>
      )}
    </li>
  );
}

function DateLabel({ dates }: { dates: DateRange }) {
  if (dates.end !== null) return formatDates(dates);
  return (
    <>
      {formatYearMonth(dates.start)} – <span className="text-foreground">Present</span>
    </>
  );
}
