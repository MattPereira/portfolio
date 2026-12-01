import { fetchProfileReadme } from "./lib/fetch-profile-readme";
import { requireReadmeHeading } from "./lib/readme-heading";
import { fetchRepoThumbnail, parseRepoRef, type RepoRef } from "./lib/repo-readme";
import type { Thumbnail } from "./thumbnail";

export interface ProofLink {
  label: string;
  url: string;
}

interface HackathonWinSource {
  title: string;
  links: ProofLink[];
  date: string;
}

export interface HackathonWin extends HackathonWinSource {
  /** Null when no proof link is a repo, or that repo's README has no image. */
  thumbnail: Thumbnail | null;
  /** The linked repo's name, or null when no proof link is a repo. */
  repoName: string | null;
}

const HACKATHONS_HEADING = "Hackathons";

/** `- Title | [Label](url) | ... | Date`: plain title, any number of links, trailing date. */
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

function parseEntry(line: string): HackathonWinSource | null {
  const parts = line
    .replace(/^-\s+/, "")
    .split("|")
    .map(part => part.trim())
    .filter(part => part !== "");

  if (parts.length < 3) return null;

  const [title, ...rest] = parts;
  const links = rest.flatMap(part => {
    const match = part.match(LINK);

    return match === null ? [] : [{ label: match[1], url: match[2] }];
  });
  const date = rest[rest.length - 1];

  // The date is the one trailing part that is not a link; without links there is
  // nothing to verify the claim with, so the entry is a README typo.
  if (links.length === 0 || LINK.test(date)) return null;

  return { title, links, date };
}

function parseHackathonWins(readme: string): HackathonWinSource[] {
  const body = requireReadmeHeading(readme, HACKATHONS_HEADING);

  if (body === "") return [];

  return body
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.startsWith("-"))
    .flatMap(line => {
      const entry = parseEntry(line);

      if (entry === null) {
        console.error(`[readme] could not parse hackathon win: ${line}`);
        return [];
      }

      return [entry];
    });
}

export async function getHackathonWins(): Promise<HackathonWin[]> {
  const entries = parseHackathonWins(await fetchProfileReadme());

  return Promise.all(
    entries.map(async entry => {
      // The proof links are a mixed bag — code, writeup, on-chain artifact — so
      // the thumbnail comes from whichever one is a repo, if any is.
      const repo: RepoRef | undefined = entry.links
        .map(link => parseRepoRef(link.url))
        .find(ref => ref !== null);

      return {
        ...entry,
        thumbnail: repo === undefined ? null : await fetchRepoThumbnail(repo),
        repoName: repo?.repo ?? null,
      };
    }),
  );
}
