import type { NextConfig } from "next";

// Only apply GitHub Pages config when building in CI
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: isGithubActions ? "export" : undefined,
  basePath: isGithubActions ? "/aiso-portal" : "",
  trailingSlash: isGithubActions ? true : false,
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubActions ? "/aiso-portal" : "",
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
