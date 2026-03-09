import type { NextConfig } from "next";

// Only apply GitHub Pages config when building in CI
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: isGithubActions ? "export" : undefined,
  basePath: isGithubActions ? "/aiso-portal" : "",
  trailingSlash: isGithubActions ? true : false,
  images: {
    unoptimized: isGithubActions,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
