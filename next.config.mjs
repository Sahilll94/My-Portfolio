import { withContentCollections } from "@content-collections/next";

const nextConfig = {
  reactStrictMode: true,
  images: {
    imageSizes: [32, 48, 64, 80, 96, 128, 160, 192, 256, 288, 320, 384, 576],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "leetcard.jacoblin.cool",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/sahil-resume.pdf",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      ...["projects", "videos", "skills", "achievements", "badges", "companies"].map((folder) => ({
        source: `/${folder}/:path*`,
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      })),
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default withContentCollections(nextConfig);
