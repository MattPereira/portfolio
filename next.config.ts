import type { NextConfig } from "next";

const acceptsMarkdown = [{ type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" }];

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return {
      // beforeFiles, not the array form (afterFiles): `Accept` negotiation on `/` must run before the static
      // page is served, and `.md` rules must precede it so `/roles/x.md` isn't read as slug `x.md`.
      beforeFiles: [
        { source: "/roles/:slug.md", destination: "/md/roles/:slug" },
        { source: "/projects/:slug.md", destination: "/md/projects/:slug" },
        { source: "/", has: acceptsMarkdown, destination: "/llms.txt" },
        { source: "/roles/:slug", has: acceptsMarkdown, destination: "/md/roles/:slug" },
        { source: "/projects/:slug", has: acceptsMarkdown, destination: "/md/projects/:slug" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
