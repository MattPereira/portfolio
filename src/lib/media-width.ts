import type { CSSProperties } from "react";

export interface MediaWidth {
  base: number | "full";
  sm?: number;
  xl?: number;
}

const breakpoints = [
  { name: "sm", minWidth: 640 },
  { name: "xl", minWidth: 1280 },
] as const;

export const mediaWidthClass = "w-(--media-w) sm:w-(--media-w-sm) xl:w-(--media-w-xl)";

function resolved(width: MediaWidth) {
  let current = width.base;
  return breakpoints.map(({ name, minWidth }) => {
    current = width[name] ?? current;
    return { name, minWidth, value: current };
  });
}

function css(value: number | "full") {
  return value === "full" ? "100%" : `${value}px`;
}

export function mediaWidthStyle(width: MediaWidth): CSSProperties {
  const style: Record<string, string> = { "--media-w": css(width.base) };
  for (const { name, value } of resolved(width)) {
    style[`--media-w-${name}`] = css(value);
  }
  return style;
}

export function mediaSizes(width: MediaWidth): string {
  const queries: string[] = [];
  let previous = width.base;
  for (const { minWidth, value } of resolved(width)) {
    if (value !== previous) {
      queries.unshift(`(min-width: ${minWidth}px) ${value === "full" ? "100vw" : `${value}px`}`);
    }
    previous = value;
  }
  return [...queries, width.base === "full" ? "100vw" : `${width.base}px`].join(", ");
}
