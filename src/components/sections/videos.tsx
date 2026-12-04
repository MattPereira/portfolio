import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { monoLabelClass, secondaryButtonClass } from "@/components/class-names";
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
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {videos.map(video => (
          <li key={video.slug}>
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-[13px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <div className="relative aspect-video overflow-hidden rounded-[13px] border bg-muted">
                {/* YouTube hqdefault thumbnails are 4:3 with letterbox bars; object-cover crops them off. */}
                <Image
                  src={video.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <span className={`${monoLabelClass} mt-4 inline-block rounded-md border px-2 py-1 text-foreground`}>
                Video
              </span>
              <h3 className="mt-3 text-lg font-medium leading-snug group-hover:underline">{video.title}</h3>
              <p className="mt-1 line-clamp-2 text-[15px] text-foreground/70">{video.description}</p>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
