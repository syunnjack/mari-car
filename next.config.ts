import type { NextConfig } from "next";
import path from "node:path";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const hasCustomDomain = Boolean(process.env.CUSTOM_DOMAIN?.trim());
const pagesBasePath = "/mari-car";
const basePath = isGitHubPages && !hasCustomDomain ? pagesBasePath : "";

const nextConfig: NextConfig = {
  // 親ディレクトリにも lockfile があるため、ワークスペースの起点を明示する
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 2,
  },
};

export default nextConfig;
