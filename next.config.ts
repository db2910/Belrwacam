import type { NextConfig } from "next";
import { isIndexableDeployment } from "./src/lib/deployment";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    return isIndexableDeployment() ? [] : [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
