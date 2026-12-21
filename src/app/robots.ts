import type { MetadataRoute } from "next";
import { isIndexableDeployment } from "@/lib/deployment";
import { siteUrl } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    // Preview crawling stays possible so robots can read the noindex response.
    rules: { userAgent: "*", allow: "/" },
    ...(isIndexableDeployment() && { sitemap: siteUrl("/sitemap.xml") }),
  };
}
