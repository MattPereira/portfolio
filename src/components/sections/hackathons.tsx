import { ArrowUpRight } from "lucide-react";
import { ListPanel, ListRow, ThumbnailMedia } from "@/components/list-row";
import { Section } from "@/components/section";
import { hackathonWins } from "@/content/hackathon-wins";

export function Hackathons() {
  return (
    <Section id="hackathons" title="Hackathons">
      <ListPanel split>
        {hackathonWins.map(win => (
          <ListRow
            key={win.slug}
            mobileLayout="stack"
            media={
              <ThumbnailMedia
                thumbnail={win.thumbnail}
                showOnMobile
                className="w-full sm:w-40 xl:w-56"
                sizes="(min-width: 1280px) 224px, (min-width: 640px) 160px, 100vw"
              />
            }
            tag={["Hackathon", win.repoName, win.date].filter((part): part is string => part !== null)}
            title={win.title}
            extra={
              <ul className="flex flex-wrap gap-2">
                {win.links.map(link => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 items-center gap-1 rounded-[9px] border border-foreground/20 px-2.5 text-xs font-medium transition-colors hover:border-foreground/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {link.label} <ArrowUpRight className="size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            }
          />
        ))}
      </ListPanel>
    </Section>
  );
}
