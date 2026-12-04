import type { Video } from "./types";

export const videosPlaylistUrl = "https://www.youtube.com/playlist?list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw";

/** Shown in this order. */
export const videos = [
  {
    slug: "intro-to-scaffold-balancer",
    title: "Intro to Scaffold Balancer",
    description:
      "Tour of the starter kit: deploy scripts, local fork, and pool operations playground",
    url: "https://www.youtube.com/watch?v=m6q5M34ZdXw&list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw",
    thumbnail: "/content/videos/intro-to-scaffold-balancer/thumbnail.jpg",
  },
  {
    slug: "create-a-hook",
    title: "Create a Hook",
    description: "Line by line walkthrough of writing and testing a swap fee discount hook",
    url: "https://www.youtube.com/watch?v=kaz6duliRPA&list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw",
    thumbnail: "/content/videos/create-a-hook/thumbnail.jpg",
  },
  {
    slug: "create-custom-amms",
    title: "Create Custom AMMs",
    description:
      "Building a custom pool: inheritance, swap logic, invariants, and balance computation",
    url: "https://www.youtube.com/watch?v=oJAXQCMVdfA&list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw",
    thumbnail: "/content/videos/create-custom-amms/thumbnail.jpg",
  },
  {
    slug: "create-a-router",
    title: "Create a Router",
    description:
      "Walkthrough of a custom router that manages liquidity positions with hooks and NFTs",
    url: "https://www.youtube.com/watch?v=pO1ChmSFTaY&list=PLFKRKS7Isj-LPvafy-qMuRSlnIFYxHNJw",
    thumbnail: "/content/videos/create-a-router/thumbnail.jpg",
  },
] satisfies Video[];
