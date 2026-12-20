import { credentials } from "@/content/credentials";
import { hackathonWins } from "@/content/hackathon-wins";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { owner, resumeUrl, siteUrl, socials } from "@/content/site";
import { videos, videosPlaylistUrl } from "@/content/videos";
import { renderIndex } from "@/modules/llms-txt";

/** `/llms.txt` rendered from live content. */
export function llmsIndex(): string {
  return renderIndex(
    { owner, socials, resumeUrl, roles, projects, videos, videosPlaylistUrl, hackathonWins, credentials },
    siteUrl,
  );
}
