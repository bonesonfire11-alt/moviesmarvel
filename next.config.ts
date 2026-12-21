import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/authors/adrian-cole", destination: "/authors/film-desk", permanent: true },
      { source: "/authors/maya-raman", destination: "/authors/television-desk", permanent: true },
      { source: "/authors/theo-bennett", destination: "/authors/features-desk", permanent: true },
      { source: "/authors/elena-marsh", destination: "/authors/guides-desk", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
