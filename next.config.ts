import type { NextConfig } from "next";

/** Old articles that live on as blog posts. */
const MOVED: Record<string, string> = {
  "/notes/harness-engineering-discipline": "harness-engineering",
  "/notes/build-buy-boost": "build-buy-boost",
  "/notes/context-engineering-replaces-prompts": "context-engineering",
  "/craft/agents-vs-workflows": "agents-vs-workflows",
  "/craft/harness-engineering": "harness-engineering",
  "/craft/five-patterns": "five-workflow-patterns",
  "/craft/code-doc-indexing": "phantom-apis",
  "/groundwork/build-buy-boost": "build-buy-boost",
};

/** Sections of the old framework site. Links to them now land on the homepage. */
const RETIRED = [
  "ai-map",
  "spine",
  "groundwork",
  "operating-model",
  "craft",
  "reusables",
  "resources",
];

const nextConfig: NextConfig = {
  experimental: { viewTransition: true },

  async redirects() {
    return [
      { source: "/privacy", destination: "/legal/privacy", permanent: true },
      { source: "/terms", destination: "/legal/terms", permanent: true },
      ...Object.entries(MOVED).map(([source, slug]) => ({
        source,
        destination: `/blog/${slug}`,
        permanent: true,
      })),
      { source: "/notes/:path*", destination: "/blog", permanent: false },
      ...RETIRED.map((section) => ({
        source: `/${section}/:path*`,
        destination: "/",
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
