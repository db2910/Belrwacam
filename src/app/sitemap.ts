import type { MetadataRoute } from "next";
import { company, navigation } from "@/data/company";
import { projectHref, projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navigation.map(({ href }) => href), ...projects.map(projectHref)];
  return paths.map((path) => ({ url: new URL(path, company.siteUrl).href }));
}
