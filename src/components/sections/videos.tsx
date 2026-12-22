import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { secondaryButtonClass } from "@/components/class-names";
import { Section } from "@/components/section";
import { videos, videosPlaylistUrl } from "@/content/videos";

export function Videos() {
  return (
    <Section
      id="videos"
      title="Videos"
      action={
        <a href={videosPlaylistUrl} target="_blank" rel="noreferrer" className={secondaryButtonClass}>
          See the playlist <ArrowUpRight className="size-4" />
        </a>
      }
    >
      <ul className="grid gap-px overflow-hidden rounded-[13px] border bg-border lg:grid-cols-3">
        {videos.map(video => (
          <li key={video.slug} className="bg-card">
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5 lg:flex-col lg:items-stretch lg:gap-4 transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:p-5"
            >
              <div className="relative aspect-video shrink-0 overflow-hidden rounded-[9px] border bg-muted sm:w-56 lg:w-auto">
                <Image
                  src={video.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 224px, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="flex items-start justify-between gap-3 text-lg font-bold leading-snug group-hover:underline">
                  {video.title}
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
                </h3>
                <p className="mt-1 line-clamp-2 text-pretty text-[15px] text-foreground/70">{video.description}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
