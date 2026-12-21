import type { MetadataRoute } from "next";
import { navigation } from "@/data/company";
import { projectHref, projects } from "@/data/projects";
import { isIndexableDeployment } from "@/lib/deployment";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexableDeployment()) return [];

  return [
    ...navigation.map(({ href }) => ({ url: siteUrl(href) })),
    ...projects.filter(project => project.indexable !== false).map(project => ({
      url: siteUrl(projectHref(project)),
      lastModified: project.lastModified,
    })),
  ];
}
