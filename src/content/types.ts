/**
 * The shapes of the content collections. Content is plain typed data, written
 * at authoring time and checked with `satisfies`; nothing is fetched at runtime.
 * Every image path is relative to `public/`, under `/content/<collection>/<slug>/`.
 */

/** `YYYY-MM`. */
export type YearMonth = `${number}-${number}`;

/** `owner/repo` on GitHub. */
export type RepoName = `${string}/${string}`;

export interface RoleLogo {
  src: string;
  alt: string;
  /**
   * Optical size correction. A rotated mark's bounding box is larger than its
   * visual body, so object-contain renders it smaller than square marks beside it.
   */
  scale?: number;
}

/** A snapshot, taken at authoring time, of a public Code Artifact by the Owner. */
export interface CodeArtifact {
  kind: "pr" | "issue" | "repo" | "commit";
  title: string;
  repo: RepoName;
  url: string;
}

export interface Highlight {
  heading: string;
  /** Plain text, no markdown. */
  body: string;
  artifacts: CodeArtifact[];
}

export interface DetailLink {
  label: string;
  url: string;
}

/** The fields a Detail Page is built from. An entry without them has no Detail Page. */
export interface Detail {
  subtitle: string;
  /** Header buttons: the first is primary, the rest secondary. */
  links: DetailLink[];
  lede: string;
  stack: string[];
  highlights: Highlight[];
  /**
   * The entry's Resume bullets as of the last generation run, verbatim from the
   * md export, including bullets dropped for lack of a public Code Artifact. A
   * re-run diffs the live Resume against these, so an Owner-declined bullet is
   * not proposed again.
   */
  resumeBullets: string[];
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
  /** Repos whose PRs back this Role's Highlights, confirmed by the Owner. */
  repos: RepoName[];
  detail?: Detail;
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
  repo: RepoName;
  url: string;
  thumbnail: Thumbnail | null;
  /** Show the repo's live GitHub star count beside its name. */
  showStars?: boolean;
  detail?: Detail;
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
