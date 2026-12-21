import type { Metadata } from "next";
import { company } from "@/data/company";
import { defaultSocialImage, type PageSeo } from "@/data/seo";
import { isIndexableDeployment } from "./deployment";

export function siteUrl(path = "/") {
  return new URL(path, company.siteUrl).href;
}

export function pageMetadata(page: PageSeo, path: string, indexable = true): Metadata {
  const canonical = siteUrl(path);
  const image = page.image ?? defaultSocialImage;
  const shareImage = {
    url: siteUrl(image.src),
    width: image.width,
    height: image.height,
    alt: image.alt,
    type: "image/jpeg",
  };
  const index = indexable && isIndexableDeployment();

  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical },
    robots: { index, follow: index },
    openGraph: {
      type: "website",
      siteName: company.name,
      title: page.title,
      description: page.description,
      url: canonical,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [shareImage],
    },
  };
}
