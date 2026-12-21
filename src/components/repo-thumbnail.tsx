import Image from "next/image";
import type { Thumbnail } from "@/content/types";

interface RepoThumbnailProps {
  thumbnail: Thumbnail;
  sizes: string;
  className: string;
}

export function RepoThumbnail({ thumbnail, sizes, className }: RepoThumbnailProps) {
  if (thumbnail.light === thumbnail.dark) {
    return <Image src={thumbnail.light} alt="" fill sizes={sizes} className={className} />;
  }

  return (
    <>
      <Image
        src={thumbnail.light}
        alt=""
        fill
        sizes={sizes}
        className={`${className} dark:hidden`}
      />
      <Image
        src={thumbnail.dark}
        alt=""
        fill
        sizes={sizes}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}
