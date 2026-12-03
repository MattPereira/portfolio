import { RepoThumbnail } from "@/components/repo-thumbnail";
import { Section } from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";
import { getHackathonWins } from "@/modules/profile-readme/hackathon-wins";

export async function Hackathons() {
  const wins = await getHackathonWins();

  return (
    <Section id="hackathons" title="Hackathons">
      {wins.length === 0 ? (
        // The section keeps its heading and anchor even with nothing to show, so a
        // fetch or parse failure is visible here as well as in the server logs.
        <p className="text-center text-muted-foreground">Hackathons are temporarily unavailable.</p>
      ) : (
        <ul className="grid auto-rows-fr gap-6 sm:grid-cols-2">
          {wins.map(win => (
            <li key={`${win.title}-${win.date}`}>
              <Card className="h-full gap-0 overflow-hidden py-0 ring-2 ring-foreground/20 lg:flex-row">
                {win.thumbnail !== null && (
                  // Repo READMEs give no dimensions, so the image fills a fixed
                  // aspect box rather than driving the layout itself. An SVG is a
                  // wordmark or logo often enough that cropping one looks broken,
                  // so those are fitted whole instead.
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-t-xl bg-muted lg:aspect-auto lg:w-[45%] lg:rounded-l-xl lg:rounded-tr-none">
                    <RepoThumbnail
                      thumbnail={win.thumbnail}
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 50vw, 100vw"
                      className={
                        win.thumbnail.light.endsWith(".svg")
                          ? "object-contain p-6"
                          : "object-cover"
                      }
                    />
                  </div>
                )}
                <CardContent className="flex min-w-0 flex-1 flex-col p-4">
                  <h3 className="text-xl font-bold leading-tight">{win.title}</h3>
                  <p className="text-base text-muted-foreground">
                    {win.repoName !== null && <>{win.repoName} &middot; </>}
                    {win.date}
                  </p>
                  {/*
                    Equal shares of the card width, however many proof links an
                    entry has. Grid rather than flex: flex would clamp each link
                    at its own label width, leaving the widest one bigger.
                  */}
                  <ul className="mt-auto grid grid-flow-col auto-cols-fr gap-2 pt-3">
                    {win.links.map(link => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex w-full items-center justify-center rounded-lg px-3 py-1.5 text-base font-bold ring-2 ring-foreground/20 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
