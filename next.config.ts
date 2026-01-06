import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure Next.js uses this project as the workspace root when multiple lockfiles exist
  outputFileTracingRoot: process.cwd(),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
