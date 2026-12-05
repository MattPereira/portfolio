import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { monoLabelClass, secondaryButtonClass } from "@/components/class-names";
import { cn } from "@/lib/utils";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import type { Logo, Thumbnail } from "@/content/types";

/**
 * The bordered panel every Section's rows sit in, one divider between each.
 * `split` lays two rows side by side on wide screens; divide-x only suits exactly two.
 */
export function ListPanel({ children, split = false }: { children: ReactNode; split?: boolean }) {
  const layout = split ? "grid divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0" : "divide-y";
  return <ul className={`${layout} overflow-hidden rounded-[13px] border bg-card`}>{children}</ul>;
}

/** An external link opens in a new tab with an ↗ arrow; a page on this site gets a Details button (a → arrow on phones). */
export interface RowLink {
  href: string;
  external: boolean;
}

interface ListRowProps {
  media: ReactNode;
  /** Joined with · ; in the `header` layout on phones, one line each. */
  tag: string[];
  title: string;
  description?: string;
  /** Without it the row doesn't link. */
  link?: RowLink;
  /** Sits under the title, e.g. Proof Link chips. */
  extra?: ReactNode;
  /**
   * Layout on phones; from `sm` up every row is media beside text.
   * `row`: same as wide screens. `stack`: media above the text, for wide thumbnails.
   * `header`: the media and a stacked tag share a top line, the rest runs full width beneath, for logos.
   */
  mobileLayout?: "row" | "stack" | "header";
}

const desktopRowClass = "sm:flex sm:flex-row sm:items-center sm:gap-5 sm:p-5";
const rowClasses = {
  row: "flex items-center gap-4 p-4 sm:gap-5 sm:p-5",
  stack: `relative flex flex-col items-stretch gap-4 p-4 ${desktopRowClass}`,
  // The text column dissolves into the grid on phones so the tag can sit beside the media while the title and body span the row.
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
    // Stacked, the arrow would land under the text; pin it beside the media instead.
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
          {/* A span, not a second link: the whole row is already the link. */}
          <span className={cn(secondaryButtonClass, "hidden shrink-0 group-hover:border-foreground/40 sm:inline-flex")}>
            Details
            <ArrowRight className="size-4" />
          </span>
        </Link>
      )}
    </li>
  );
}

/** Role and Credential logos are dark artwork, so they get a light tile to stay legible on the dark theme. */
export function LogoMedia({
  logo,
  className = "size-12 p-1.5 sm:size-16 sm:p-2",
  sizes = "(min-width: 640px) 64px, 48px",
}: {
  logo: Logo;
  /** Size and padding of the tile; `sizes` should match its width. */
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-[9px] bg-white ${className}`}>
      <Image
        src={logo.src}
        alt={logo.alt}
        width={80}
        height={80}
        sizes={sizes}
        className="size-full object-contain"
        style={{ scale: logo.scale }}
      />
    </div>
  );
}

/**
 * A 16:9 frame, hidden on phones (unless `showOnMobile`) so the text keeps the row's width. An SVG is
 * a wordmark or logo often enough that cropping one looks broken, so those are
 * fitted whole instead.
 */
export function ThumbnailMedia({
  thumbnail,
  className = "w-36",
  sizes = "144px",
  showOnMobile = false,
}: {
  thumbnail: Thumbnail | null;
  /** Width of the frame; `sizes` should match it. */
  className?: string;
  sizes?: string;
  showOnMobile?: boolean;
}) {
  return (
    <div className={`relative ${showOnMobile ? "" : "hidden sm:block"} aspect-video shrink-0 overflow-hidden rounded-[9px] border bg-muted ${className}`}>
      {thumbnail !== null && (
        <RepoThumbnail
          thumbnail={thumbnail}
          sizes={sizes}
          className={thumbnail.light.endsWith(".svg") ? "object-contain p-3" : "object-cover"}
        />
      )}
    </div>
  );
}
