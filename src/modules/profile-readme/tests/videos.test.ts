import { afterEach, describe, expect, it, vi } from "vitest";
import { getVideos } from "../videos";
import { profileReadme, stubGitHub } from "./stub-github";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getVideos", () => {
  it("reads every Video in the real Profile README, in README order", async () => {
    stubGitHub(profileReadme);

    expect((await getVideos()).map(video => video.title)).toEqual([
      "Intro to Scaffold Balancer",
      "Create a Hook",
      "Create Custom AMMs",
      "Create a Router",
    ]);
  });

  it("extracts the youtube id from a watch URL that also carries a playlist", async () => {
    stubGitHub(profileReadme);
    const [first] = await getVideos();

    expect(first).toEqual({
      title: "Intro to Scaffold Balancer",
      description:
        "Tour of the starter kit: deploy scripts, local fork, and pool operations playground",
      url: "https://www.youtube.com/watch?v=m6q5M34ZdXw&list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw",
      youtubeId: "m6q5M34ZdXw",
      thumbnailUrl: "https://i.ytimg.com/vi/m6q5M34ZdXw/hqdefault.jpg",
    });
  });

  it("derives every Thumbnail from the video id rather than the README", async () => {
    stubGitHub(profileReadme);

    for (const video of await getVideos()) {
      expect(video.thumbnailUrl).toBe(`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`);
      expect(profileReadme).not.toContain(video.thumbnailUrl);
    }
  });

  it("reads a youtu.be short link", async () => {
    stubGitHub("### Videos\n\n- [Short](https://youtu.be/kaz6duliRPA) – A short link");

    expect((await getVideos())[0].youtubeId).toBe("kaz6duliRPA");
  });

  it("accepts a hyphen separator and keeps further dashes in the description", async () => {
    stubGitHub("### Videos\n\n- [T](https://youtu.be/kaz6duliRPA) - One thing – and another: nicely");

    expect((await getVideos())[0].description).toBe("One thing – and another: nicely");
  });

  it("stops at the next README Heading", async () => {
    stubGitHub(
      "### Videos\n\n- [A](https://youtu.be/kaz6duliRPA) – a\n\n### Other\n\n- [B](https://youtu.be/oJAXQCMVdfA) – b",
    );

    expect((await getVideos()).map(video => video.title)).toEqual(["A"]);
  });

  it("returns nothing when the Videos README Heading is missing", async () => {
    stubGitHub("### Projects\n\n- [A](https://youtu.be/kaz6duliRPA) – B");

    expect(await getVideos()).toEqual([]);
  });

  it("drops a line whose link is not a recognisable youtube video", async () => {
    stubGitHub("### 🎥 Videos\n\n- [Not a video](https://example.com) – nope");

    expect(await getVideos()).toEqual([]);
  });

  it("returns nothing rather than throwing when GitHub is down", async () => {
    vi.stubGlobal("fetch", async () => new Response("", { status: 503 }));

    expect(await getVideos()).toEqual([]);
  });
});
