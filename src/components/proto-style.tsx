"use client";

// PROTOTYPE (#18): applies the chosen style to <html> so the header and footer restyle too. Never merge.

import { useEffect } from "react";

export function ProtoStyle({ variant }: { variant: string }) {
  useEffect(() => {
    const html = document.documentElement;
    // B is dark-only; globals.css keys its dark tokens and `dark:` variant off this attribute too,
    // because next-themes owns the `dark` class.
    html.dataset.protoStyle = variant;
    return () => {
      delete html.dataset.protoStyle;
    };
  }, [variant]);
  return null;
}
