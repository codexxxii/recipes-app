import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typedRoutes: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "q2pdwy5eo4.ufs.sh" }],
  },
};

export default nextConfig;
