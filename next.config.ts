import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  cacheComponents: true,
  experimental: {
    optimizePackageImports: ["framer-motion", "zustand"],
  }
};

export default nextConfig;
