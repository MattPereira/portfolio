/**
 * The shapes of the content collections. Content is plain typed data, written
 * at authoring time and checked with `satisfies`; nothing is fetched at runtime.
 * Every image path is relative to `public/`, under `/content/<collection>/<slug>/`.
 */

/** `YYYY-MM`. */
export type YearMonth = `${number}-${number}`;

export interface RoleLogo {
  src: string;
  alt: string;
  /**
   * Optical size correction. A rotated mark's bounding box is larger than its
   * visual body, so object-contain renders it smaller than square marks beside it.
   */
  scale?: number;
}

export interface Role {
  /** Equals the entry's filename. */
  slug: string;
  title: string;
  employer: string;
  logo: RoleLogo;
  description: string;
  start: YearMonth;
  /** Null while the Role is current. */
  end: YearMonth | null;
}

/**
 * A repo hero is often a wordmark that only reads on one background, so a
 * Repo README that ships both variants is kept as both. `dark` equals `light`
 * when there is only the one image.
 */
export interface Thumbnail {
  light: string;
  dark: string;
}

export interface Project {
  /** Equals the entry's filename. */
  slug: string;
  title: string;
  description: string;
  /** `owner/repo` on GitHub. */
  repo: string;
  url: string;
  thumbnail: Thumbnail | null;
}

export interface Video {
  slug: string;
  title: string;
  description: string;
  url: string;
  /** A downloaded YouTube hqdefault frame, always 480x360. */
  thumbnail: string;
}

export interface ProofLink {
  label: string;
  url: string;
}

export interface HackathonWin {
  slug: string;
  title: string;
  /** Display date, e.g. `Feb 2024`. */
  date: string;
  links: ProofLink[];
  /** The name of the repo among the Proof Links, or null when none is a repo. */
  repoName: string | null;
  thumbnail: Thumbnail | null;
}
