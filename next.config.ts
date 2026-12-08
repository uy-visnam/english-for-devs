import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Giữ liên kết cũ (đường dẫn tiếng Việt) hoạt động.
  async redirects() {
    return [
      { source: "/cap/:level", destination: "/level/:level", permanent: true },
      { source: "/bai/:id", destination: "/lesson/:id", permanent: true },
    ];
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
