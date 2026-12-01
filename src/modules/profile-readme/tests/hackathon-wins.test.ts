import { afterEach, describe, expect, it, vi } from "vitest";
import { getHackathonWins } from "../hackathon-wins";
import { profileReadme, realRepos, stubGitHub } from "./stub-github";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getHackathonWins", () => {
  it("reads every Hackathon Win in the real Profile README, in README order", async () => {
    stubGitHub(profileReadme, realRepos);

    expect((await getHackathonWins()).map(win => win.title)).toEqual([
      "ETH Denver Bounty Winner",
      "Lukso Hackathon Bounty Winner",
    ]);
  });

  it("reads the title, every Proof Link, the trailing date, and the repo behind it", async () => {
    stubGitHub(profileReadme, realRepos);
    const [first] = await getHackathonWins();

    expect(first).toEqual({
      title: "ETH Denver Bounty Winner",
      date: "Feb 2024",
      links: [
        { label: "Github", url: "https://github.com/MattPereira/FundGuys" },
        {
          label: "NFT",
          url: "https://opensea.io/item/arbitrum/0x93fd88df3e2a377c0f23bf22c1cfd87047818d20/126",
        },
        { label: "Devfolio", url: "https://devfolio.co/projects/fundguys-9ed9" },
      ],
      repoName: "FundGuys",
      // FundGuys hosts no Hero, so its committed image is resolved against the branch.
      thumbnail: {
        light: "https://raw.githubusercontent.com/MattPereira/FundGuys/main/packages/nextjs/public/thumbnail.jpg",
        dark: "https://raw.githubusercontent.com/MattPereira/FundGuys/main/packages/nextjs/public/thumbnail.jpg",
      },
    });
  });

  it("keeps every Proof Link rather than only the first", async () => {
    stubGitHub(profileReadme, realRepos);

    for (const win of await getHackathonWins()) {
      expect(win.links).toHaveLength(3);
    }
  });

  it("takes the Thumbnail from whichever Proof Link is a repo", async () => {
    stubGitHub("### Hackathons\n\n- Win | [Site](https://e.com) | [Code](https://github.com/a/b) | Jan 2024", {
      "a/b": { main: "![hero](https://e.com/hero.png)" },
    });
    const [win] = await getHackathonWins();

    expect(win.repoName).toBe("b");
    expect(win.thumbnail).toEqual({ light: "https://e.com/hero.png", dark: "https://e.com/hero.png" });
  });

  it("has no repo or Thumbnail when no Proof Link is a repo", async () => {
    stubGitHub("### Hackathons\n\n- Win | [Site](https://e.com) | Jan 2024");
    const [win] = await getHackathonWins();

    expect(win.repoName).toBeNull();
    expect(win.thumbnail).toBeNull();
  });

  it("returns nothing when the Hackathons README Heading is missing", async () => {
    stubGitHub("### 🎥 Videos\n\n- [A](https://example.com) – B");

    expect(await getHackathonWins()).toEqual([]);
  });

  it("skips a line with no Proof Links rather than inventing a Hackathon Win", async () => {
    stubGitHub("### Hackathons\n\n- Just a note | Feb 2024");

    expect(await getHackathonWins()).toEqual([]);
  });

  it("skips a line with no trailing date", async () => {
    stubGitHub("### Hackathons\n\n- Win | [Site](https://e.com) | [Code](https://github.com/a/b)");

    expect(await getHackathonWins()).toEqual([]);
  });
});
