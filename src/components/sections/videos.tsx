import Image from "next/image";
import { Section } from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";
import { videos } from "@/content/videos";

export function Videos() {
  return (
    <Section id="videos" title="Videos">
      <ul className="grid auto-rows-fr gap-6 sm:grid-cols-2">
        {videos.map(video => (
          <li key={video.slug}>
            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Card className="h-full gap-0 overflow-hidden py-0 ring-2 ring-foreground/20 lg:flex-row">
                {/* YouTube hqdefault thumbnails are always 480x360. */}
                <Image
                  src={video.thumbnail}
                  alt=""
                  width={480}
                  height={360}
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-video w-full rounded-t-xl object-cover lg:w-[45%] lg:rounded-l-xl lg:rounded-tr-none"
                />
                <CardContent className="p-4">
                  <h3 className="text-xl font-bold leading-tight group-hover:text-primary">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-base text-muted-foreground">{video.description}</p>
                </CardContent>
              </Card>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
