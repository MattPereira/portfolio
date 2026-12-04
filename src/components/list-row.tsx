import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { monoLabelClass } from "@/components/class-names";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import type { RoleLogo, Thumbnail } from "@/content/types";

/**
 * The bordered panel every Section's rows sit in, one divider between each.
 * `split` lays two rows side by side on wide screens; divide-x only suits exactly two.
 */
export function ListPanel({ children, split = false }: { children: ReactNode; split?: boolean }) {
  const layout = split ? "grid divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0" : "divide-y";
  return <ul className={`${layout} overflow-hidden rounded-[13px] border bg-card`}>{children}</ul>;
}

/** An external link opens in a new tab with an ↗ arrow; a page on this site gets a → arrow. */
export interface RowLink {
  href: string;
  external: boolean;
}

interface ListRowProps {
  media: ReactNode;
  tag: string;
  title: string;
  description?: string;
  /** Without it the row doesn't link. */
  link?: RowLink;
  /** Sits under the title, e.g. Proof Link chips. */
  extra?: ReactNode;
}

const rowClass = "flex items-center gap-4 p-4 sm:gap-5 sm:p-5";
const linkClass = `group ${rowClass} transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary`;

export function ListRow({ media, tag, title, description, link, extra }: ListRowProps) {
  const content = (
    <>
      {media}
      <div className="min-w-0 flex-1">
        <p className={monoLabelClass}>
          {tag}
        </p>
        <h3 className="mt-1 text-lg font-bold leading-snug group-hover:underline">{title}</h3>
        {description && <p className="mt-1 line-clamp-2 text-[15px] text-foreground/70">{description}</p>}
        {extra && <div className="mt-2">{extra}</div>}
      </div>
    </>
  );

  if (link === undefined) {
    return <li className={rowClass}>{content}</li>;
  }

  return (
    <li>
      {link.external ? (
        <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
          {content}
          <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" />
        </a>
      ) : (
        <Link href={link.href} className={linkClass}>
          {content}
          <ArrowRight className="size-5 shrink-0 text-muted-foreground" />
        </Link>
      )}
    </li>
  );
}

/** Role logos are dark artwork, so they get a light tile to stay legible on the dark theme. */
export function LogoMedia({
  logo,
  className = "size-16 p-2",
  sizes = "64px",
}: {
  logo: RoleLogo;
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
 * A 16:9 frame, hidden on phones so the text keeps the row's width. An SVG is
 * a wordmark or logo often enough that cropping one looks broken, so those are
 * fitted whole instead.
 */
export function ThumbnailMedia({
  thumbnail,
  className = "w-36",
  sizes = "144px",
}: {
  thumbnail: Thumbnail | null;
  /** Width of the frame; `sizes` should match it. */
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative hidden aspect-video shrink-0 overflow-hidden rounded-[9px] border bg-muted sm:block ${className}`}>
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
