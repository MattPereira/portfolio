import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { monoLabelClass, secondaryButtonClass } from "@/components/class-names";
import { cn } from "@/lib/utils";
import { type MediaWidth, mediaSizes, mediaWidthClass, mediaWidthStyle } from "@/lib/media-width";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import type { Logo, Thumbnail } from "@/content/types";

export function ListPanel({ children, split = false }: { children: ReactNode; split?: boolean }) {
  const layout = split ? "grid divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0" : "divide-y";
  return <ul className={`${layout} overflow-hidden rounded-[13px] border bg-card`}>{children}</ul>;
}

export interface RowLink {
  href: string;
  external: boolean;
}

interface ListRowProps {
  media: ReactNode;
  tag: string[];
  title: string;
  description?: string;
  link?: RowLink;
  extra?: ReactNode;
  mobileLayout?: "row" | "stack" | "header";
}

const desktopRowClass = "sm:flex sm:flex-row sm:items-center sm:gap-5 sm:p-5";
const rowClasses = {
  row: "flex items-center gap-4 p-4 sm:gap-5 sm:p-5",
  stack: `relative flex flex-col items-stretch gap-4 p-4 ${desktopRowClass}`,
  header: `grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 p-4 ${desktopRowClass}`,
};
const linkStateClass = "group transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary";

export function ListRow({ media, tag, title, description, link, extra, mobileLayout = "row" }: ListRowProps) {
  const header = mobileLayout === "header";
  const spanRow = header && "col-span-full";
  const content = (
    <>
      {media}
      <div className={header ? "contents sm:block sm:min-w-0 sm:flex-1" : "min-w-0 flex-1"}>
        <p className={cn(monoLabelClass, header && "col-start-2 row-start-1")}>
          {tag.map((part, i) => (
            <span key={part} className={header ? "block sm:inline" : undefined}>
              {i > 0 && <span className={header ? "hidden sm:inline" : undefined}> · </span>}
              {part}
            </span>
          ))}
        </p>
        <h3 className={cn("text-lg font-bold leading-snug group-hover:underline", header ? "col-span-full sm:mt-1" : "mt-1")}>{title}</h3>
        {description && <p className={cn("line-clamp-2 text-[15px] text-foreground/70", spanRow, header ? "-mt-2 sm:mt-1" : "mt-1")}>{description}</p>}
        {extra && <div className={cn(spanRow, "mt-2", header && "-mt-1 sm:mt-2")}>{extra}</div>}
      </div>
    </>
  );

  const rowClass = rowClasses[mobileLayout];
  if (link === undefined) {
    return <li className={rowClass}>{content}</li>;
  }

  const linkClass = cn(linkStateClass, rowClass);
  const arrowClass = cn(
    "size-5 shrink-0 text-muted-foreground",
    mobileLayout === "stack" && "absolute top-4 right-4 sm:static",
    header && "col-start-3 row-start-1",
  );

  return (
    <li>
      {link.external ? (
        <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
          {content}
          <ArrowUpRight className={arrowClass} />
        </a>
      ) : (
        <Link href={link.href} className={linkClass}>
          {content}
          <ArrowRight className={cn(arrowClass, "sm:hidden")} />
          <span className={cn(secondaryButtonClass, "hidden shrink-0 group-hover:border-foreground/40 dark:group-hover:text-primary sm:inline-flex")}>
            Details
            <ArrowRight className="size-4" />
          </span>
        </Link>
      )}
    </li>
  );
}

export function LogoMedia({
  logo,
  width = { base: 48, sm: 64 },
  className = "p-1.5 sm:p-2",
}: {
  logo: Logo;
  width?: MediaWidth;
  className?: string;
}) {
  return (
    <div
      className={cn("flex aspect-square shrink-0 items-center justify-center rounded-[9px] bg-white", mediaWidthClass, className)}
      style={mediaWidthStyle(width)}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={80}
        height={80}
        sizes={mediaSizes(width)}
        className="size-full object-contain"
        style={{ scale: logo.opticalScale }}
      />
    </div>
  );
}

export function ThumbnailMedia({
  thumbnail,
  width = { base: 144 },
  showOnMobile = false,
}: {
  thumbnail: Thumbnail | null;
  width?: MediaWidth;
  showOnMobile?: boolean;
}) {
  return (
    <div
      className={cn("relative aspect-video shrink-0 overflow-hidden rounded-[9px] border bg-muted", !showOnMobile && "hidden sm:block", mediaWidthClass)}
      style={mediaWidthStyle(width)}
    >
      {thumbnail !== null && (
        <RepoThumbnail
          thumbnail={thumbnail}
          sizes={mediaSizes(width)}
          className={thumbnail.light.endsWith(".svg") ? "object-contain p-3" : "object-cover"}
        />
      )}
    </div>
  );
}
