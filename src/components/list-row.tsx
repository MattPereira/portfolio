import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import type { RoleLogo, Thumbnail } from "@/content/types";

/** The bordered panel every Section's rows sit in, one divider between each. */
export function ListPanel({ children }: { children: ReactNode }) {
  return <ul className="divide-y overflow-hidden rounded-[13px] border bg-card">{children}</ul>;
}

interface ListRowProps {
  media: ReactNode;
  tag: string;
  title: string;
  description?: string;
  /** A page on this site, with a → arrow. */
  href?: string;
  /** Opens in a new tab with an ↗ arrow. Without it or `href` the row doesn't link. */
  externalHref?: string;
  /** Sits under the title, e.g. Proof Link chips. */
  extra?: ReactNode;
}

const rowClass = "flex items-center gap-4 p-4 sm:gap-5 sm:p-5";
const linkClass = `group ${rowClass} transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary`;

export function ListRow({ media, tag, title, description, href, externalHref, extra }: ListRowProps) {
  const content = (
    <>
      {media}
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          {tag}
        </p>
        <h3 className="mt-1 text-lg font-bold leading-snug group-hover:underline">{title}</h3>
        {description && <p className="mt-1 line-clamp-2 text-[15px] text-foreground/70">{description}</p>}
        {extra && <div className="mt-2">{extra}</div>}
      </div>
    </>
  );

  if (href !== undefined) {
    return (
      <li>
        <Link href={href} className={linkClass}>
          {content}
          <ArrowRight className="size-5 shrink-0 text-muted-foreground" />
        </Link>
      </li>
    );
  }

  if (externalHref !== undefined) {
    return (
      <li>
        <a href={externalHref} target="_blank" rel="noreferrer" className={linkClass}>
          {content}
          <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" />
        </a>
      </li>
    );
  }

  return <li className={rowClass}>{content}</li>;
}

/** Role logos are dark artwork, so they get a light tile to stay legible on the dark theme. */
export function LogoMedia({
  logo,
  className = "size-14 p-2",
  sizes = "56px",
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
export function ThumbnailMedia({ thumbnail }: { thumbnail: Thumbnail | null }) {
  return (
    <div className="relative hidden aspect-video w-36 shrink-0 overflow-hidden rounded-[9px] border bg-muted sm:block">
      {thumbnail !== null && (
        <RepoThumbnail
          thumbnail={thumbnail}
          sizes="144px"
          className={thumbnail.light.endsWith(".svg") ? "object-contain p-3" : "object-cover"}
        />
      )}
    </div>
  );
}
