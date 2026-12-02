import type { NextConfig } from "next";

// When INTERNAL_API_URL is set (single-container deploy), proxy /api to Laravel.
const internalApi = process.env.INTERNAL_API_URL;

const nextConfig: NextConfig = {
  async rewrites() {
    return internalApi
      ? [{ source: "/api/:path*", destination: `${internalApi}/:path*` }]
      : [];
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
