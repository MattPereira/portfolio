import Image from "next/image";
import type { ReactNode } from "react";
import { monoLabelClass } from "@/components/class-names";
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
  extra: ReactNode;
}

export function ListRow({ media, tag, title, extra }: ListRowProps) {
  return (
    <li className="flex flex-col items-stretch gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
      {media}
      <div className="min-w-0 flex-1">
        <p className={monoLabelClass}>{tag.join(" · ")}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug">{title}</h3>
        <div className="mt-2">{extra}</div>
      </div>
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
