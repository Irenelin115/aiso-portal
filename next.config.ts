import type { NextConfig } from "next";

// Only apply GitHub Pages config when building in CI
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: isGithubActions ? "export" : undefined,
  basePath: isGithubActions ? "/aiso-portal" : "",
  trailingSlash: isGithubActions ? true : false,
  images: {
    unoptimized: isGithubActions,
  },
};

export default nextConfig;
