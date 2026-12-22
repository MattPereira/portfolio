import { goldTintClass } from "@/components/class-names";
import { ListPanel, ListRow, ThumbnailMedia } from "@/components/list-row";
import { Section } from "@/components/section";
import { hackathonWins } from "@/content/hackathon-wins";
import { cn } from "@/lib/utils";

export function Hackathons() {
  return (
    <Section id="hackathons" title="Hackathons">
      <ListPanel split>
        {hackathonWins.map(win => (
          <ListRow
            key={win.slug}
            media={
              <ThumbnailMedia
                thumbnail={win.thumbnail}
                showOnMobile
                width={{ base: "full", sm: 160, xl: 224 }}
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
                      className={cn(
                        goldTintClass,
                        "inline-flex h-8 items-center rounded-[9px] px-3 text-sm font-medium hover:bg-primary dark:hover:bg-primary dark:hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      )}
                    >
                      {link.label}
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
