import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  typescript: {
    // ignoreBuildErrors: true,
  },
  rewrites: async () => [
    // 이 부분은 개발 환경에서만 동작합니다.
    {
      source: "/api/v1/:path*",
      destination: "https://essaily.site/api/v1/:path*",
    },
  ],
};

export default nextConfig;
