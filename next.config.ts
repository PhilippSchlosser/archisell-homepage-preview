import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/archisell-preview",
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: "/archisell-preview" },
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
