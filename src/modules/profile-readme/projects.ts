import { fetchProfileReadme } from "./lib/fetch-profile-readme";
import { parseLinkedListItems, requireReadmeHeading, type LinkedListItem } from "./lib/readme-heading";
import { fetchRepoThumbnail, parseRepoRef, type RepoRef } from "./lib/repo-readme";
import type { Thumbnail } from "./thumbnail";

interface ProjectSource extends LinkedListItem {
  repo: RepoRef;
}

export interface Project extends ProjectSource {
  /** Null when the linked repo's README has no image; the card renders without one. */
  thumbnail: Thumbnail | null;
}

const PROJECTS_HEADING = "Projects";

function parseProjects(readme: string): ProjectSource[] {
  const body = requireReadmeHeading(readme, PROJECTS_HEADING);

  if (body === "") return [];

  return parseLinkedListItems(body).flatMap(item => {
    const repo = parseRepoRef(item.url);

    if (repo === null) {
      console.error(`[readme] project "${item.title}" does not link to a github repo: ${item.url}`);
      return [];
    }

    return [{ ...item, repo }];
  });
}

export async function getProjects(): Promise<Project[]> {
  const projects = parseProjects(await fetchProfileReadme());

  return Promise.all(
    projects.map(async project => ({
      ...project,
      thumbnail: await fetchRepoThumbnail(project.repo),
    })),
  );
}
