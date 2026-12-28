import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    const projects = ["civic-projects", "commercial", "exhibitions", "interior", "residential", "urban-interventions"];
    return [
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/founders", destination: "/our-team", permanent: true },
      ...projects.map((slug) => ({ source: `/${slug}`, destination: `/projects/${slug}`, permanent: true })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
