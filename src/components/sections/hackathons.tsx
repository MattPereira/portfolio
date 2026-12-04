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
            media={<ThumbnailMedia thumbnail={win.thumbnail} />}
            tag={["Hackathon win", win.repoName, win.date].filter(Boolean).join(" · ")}
            title={win.title}
            extra={
              <ul className="flex flex-wrap gap-2">
                {win.links.map(link => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-foreground/15 px-2 py-0.5 text-xs font-medium transition-colors hover:border-foreground/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
