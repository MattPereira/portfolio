import { afterEach, describe, expect, it, vi } from "vitest";
import { getProjects } from "../projects";
import { profileReadme, realRepos, stubGitHub } from "./stub-github";

afterEach(() => {
  vi.unstubAllGlobals();
});

/** A Profile README listing one Project, linked to `owner/repo`. */
function oneProject(slug = "MattPereira/demo"): string {
  return `### Projects\n\n- [Demo](https://github.com/${slug}) – A demo`;
}

/** The Thumbnail of a single Project whose Repo README is `markdown` on `main`. */
async function thumbnailFor(markdown: string) {
  stubGitHub(oneProject(), { "MattPereira/demo": { main: markdown } });
  const [project] = await getProjects();

  return project.thumbnail;
}

describe("getProjects", () => {
  it("reads every Project in the real Profile README, in README order", async () => {
    stubGitHub(profileReadme, realRepos);

    expect((await getProjects()).map(project => project.title)).toEqual([
      "Open Caddie",
      "Scaffold Balancer",
      "HoldSight",
    ]);
  });

  it("reads a Project's title, description, url, repo, and Thumbnail", async () => {
    stubGitHub(profileReadme, realRepos);
    const [first] = await getProjects();
    const hero = "https://github.com/user-attachments/assets/7849fec4-f2cc-44e6-964b-372c134c9007";

    expect(first).toEqual({
      title: "Open Caddie",
      description: "A modern golf score keeper for match play and tournament coordination",
      url: "https://github.com/MattPereira/open-caddie",
      repo: { owner: "MattPereira", repo: "open-caddie" },
      thumbnail: { light: hero, dark: hero },
    });
  });

  it("keeps a Project owned by an organisation, reading markdown image syntax", async () => {
    stubGitHub(profileReadme, realRepos);
    const [, second] = await getProjects();
    const hero = "https://github.com/user-attachments/assets/2f7538cf-d252-43be-9a9a-c8b84a37349c";

    expect(second.repo).toEqual({ owner: "balancer", repo: "scaffold-balancer-v3" });
    expect(second.thumbnail).toEqual({ light: hero, dark: hero });
  });

  it("takes the Hero of a Repo README whose later images are committed screenshots", async () => {
    stubGitHub(profileReadme, realRepos);
    const [, , holdsight] = await getProjects();
    const hero = "https://github.com/user-attachments/assets/a6b5ce5a-781f-4297-8a2b-49e957c6af2f";

    expect(holdsight.thumbnail).toEqual({ light: hero, dark: hero });
  });

  it("reads owner and repo from a URL with a trailing path", async () => {
    stubGitHub("### Projects\n\n- [H](https://github.com/MattPereira/holdsight/tree/main) – h");

    expect((await getProjects())[0].repo).toEqual({ owner: "MattPereira", repo: "holdsight" });
  });

  it("returns nothing when the Projects README Heading is missing", async () => {
    stubGitHub("### 🎥 Videos\n\n- [A](https://example.com) – B");

    expect(await getProjects()).toEqual([]);
  });

  it("drops a line that does not link to a github repo", async () => {
    stubGitHub("### Projects\n\n- [Site](https://example.com) – Not a repo");

    expect(await getProjects()).toEqual([]);
  });

  it("ignores lines under the heading that are not linked list items", async () => {
    stubGitHub("### Projects\n\nSome prose.\n\n- [Demo](https://github.com/a/b) – d", {});

    expect((await getProjects()).map(project => project.title)).toEqual(["Demo"]);
  });
});

describe("Project Thumbnails", () => {
  it("prefers the hosted Hero over committed screenshots further down", async () => {
    const markdown = "![shot](public/screenshots/theses.png)\n\n![hero](https://example.com/a.png)";

    expect(await thumbnailFor(markdown)).toEqual({
      light: "https://example.com/a.png",
      dark: "https://example.com/a.png",
    });
  });

  it("takes whichever image syntax appears first", async () => {
    const markdown = "<img src='https://example.com/first.png' />\n\n![alt](https://e.com/2.png)";

    expect((await thumbnailFor(markdown))?.light).toBe("https://example.com/first.png");
  });

  it("falls back to the first committed image, resolved against the branch", async () => {
    const markdown = "![shot](./docs/one.png)\n<img src='./two.png' />";

    expect((await thumbnailFor(markdown))?.light).toBe(
      "https://raw.githubusercontent.com/MattPereira/demo/main/docs/one.png",
    );
  });

  it("drops a leading slash on a committed image rather than doubling it", async () => {
    expect((await thumbnailFor("![hero](/hero.png)"))?.light).toBe(
      "https://raw.githubusercontent.com/MattPereira/demo/main/hero.png",
    );
  });

  it("is null for a Repo README with no image", async () => {
    expect(await thumbnailFor("# Title\n\nProse and a [link](https://example.com).")).toBeNull();
  });

  it("carries both colour-scheme variants of a <picture>", async () => {
    const markdown = `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://e.com/logo.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://e.com/logo-black.svg">
  <img alt="logo" src="https://e.com/logo.svg">
</picture>`;

    expect(await thumbnailFor(markdown)).toEqual({
      light: "https://e.com/logo-black.svg",
      dark: "https://e.com/logo.svg",
    });
  });

  it("uses the <img> for a scheme the picture does not cover, and drops srcset descriptors", async () => {
    const markdown = `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://e.com/dark.png 1x, https://e.com/dark@2x.png 2x">
  <img src="https://e.com/hero.png">
</picture>`;

    expect(await thumbnailFor(markdown)).toEqual({
      light: "https://e.com/hero.png",
      dark: "https://e.com/dark.png",
    });
  });

  it("resolves committed colour-scheme variants against the branch", async () => {
    const markdown = `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/logo-black.svg">
  <img alt="logo" src="assets/logo.svg">
</picture>`;
    const raw = "https://raw.githubusercontent.com/MattPereira/demo/main";

    expect(await thumbnailFor(markdown)).toEqual({
      light: `${raw}/assets/logo-black.svg`,
      dark: `${raw}/assets/logo.svg`,
    });
  });

  it("reads main without asking for master", async () => {
    const fetched = stubGitHub(oneProject(), { "MattPereira/demo": { main: "![h](https://e.com/h.png)" } });
    await getProjects();

    expect(fetched).toEqual([
      "https://raw.githubusercontent.com/MattPereira/MattPereira/main/README.md",
      "https://raw.githubusercontent.com/MattPereira/demo/main/README.md",
    ]);
  });

  it("falls back to master, resolving committed images against it", async () => {
    stubGitHub(oneProject(), { "MattPereira/demo": { master: "![h](assets/logo.svg)" } });

    expect((await getProjects())[0].thumbnail?.light).toBe(
      "https://raw.githubusercontent.com/MattPereira/demo/master/assets/logo.svg",
    );
  });

  it("is null when the repo has no README on either branch", async () => {
    stubGitHub(oneProject());

    expect((await getProjects())[0].thumbnail).toBeNull();
  });
});
