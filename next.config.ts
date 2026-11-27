import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // อนุญาตให้ next/image โหลดรูปจากโดเมนภายนอก (ใช้ในหน้า /products)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
        pathname: "/product-images/**",
      },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
