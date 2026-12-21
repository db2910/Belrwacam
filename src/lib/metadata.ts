import type { Metadata } from "next";
import { company, type Photo } from "@/data/company";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image: Photo = company.imagery.hero,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: company.name,
      title: `${title} | ${company.name}`,
      description,
      url: path,
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: { card: "summary_large_image" },
  };
}
