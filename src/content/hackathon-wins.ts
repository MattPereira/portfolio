import type { HackathonWin } from "./types";

/** Shown in this order. */
export const hackathonWins = [
  {
    slug: "fundguys",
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
    thumbnail: {
      light: "/content/hackathon-wins/fundguys/thumbnail.jpg",
      dark: "/content/hackathon-wins/fundguys/thumbnail.jpg",
    },
  },
  {
    slug: "updev",
    title: "Lukso Bounty Winner",
    date: "Dec 2023",
    links: [
      { label: "Github", url: "https://github.com/bshevchenko/updev" },
      { label: "Website", url: "https://updev.vercel.app/" },
      { label: "Medium", url: "https://medium.com/lukso/buildup-2-hackathon-winners-0f784793bc43" },
    ],
    repoName: "updev",
    thumbnail: {
      light: "/content/hackathon-wins/updev/thumbnail.svg",
      dark: "/content/hackathon-wins/updev/thumbnail-dark.svg",
    },
  },
] satisfies HackathonWin[];
