import type { NextConfig } from "next";

// GitHub Pages serves this repo under a folder. Cloudflare previews serve it from the root.
const basePath =
  process.env.NODE_ENV === "production" && !process.env.CF_PAGES ? "/Iron---Oak-Fitness" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
