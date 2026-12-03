import { ListPanel, ListRow, ThumbnailMedia } from "@/components/list-row";
import { Section } from "@/components/section";
import { videos } from "@/content/videos";

export function Videos() {
  return (
    <Section id="videos" title="Videos">
      <ListPanel>
        {videos.map(video => (
          <ListRow
            key={video.slug}
            media={<ThumbnailMedia thumbnail={{ light: video.thumbnail, dark: video.thumbnail }} />}
            tag="Video · YouTube"
            title={video.title}
            description={video.description}
            link={{ href: video.url, external: true }}
          />
        ))}
      </ListPanel>
    </Section>
  );
}
