/**
 * A repo hero is often a wordmark that only reads on one background, so a
 * README that ships both variants is carried through as both. `dark` equals
 * `light` when the README has only the one image.
 */
export interface Thumbnail {
  light: string;
  dark: string;
}
