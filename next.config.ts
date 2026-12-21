import type { NextConfig } from "next";

const acceptsMarkdown = [{ type: "header" as const, key: "accept", value: "(.*)text/markdown(.*)" }];

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/roles/:slug.md", destination: "/md/roles/:slug" },
        { source: "/projects/:slug.md", destination: "/md/projects/:slug" },
        { source: "/resume.md", destination: "/md/resume" },
        { source: "/", has: acceptsMarkdown, destination: "/llms.txt" },
        { source: "/resume", has: acceptsMarkdown, destination: "/md/resume" },
        { source: "/roles/:slug", has: acceptsMarkdown, destination: "/md/roles/:slug" },
        { source: "/projects/:slug", has: acceptsMarkdown, destination: "/md/projects/:slug" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
