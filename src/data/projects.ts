import type { Photo } from "./company";

export interface Project {
  slug: string;
  title: string;
  client: string;
  description: string;
  overview: string[];
  scope: string[];
  category?: string;
  location?: string;
  status?: string;
  cover: Photo;
  coverIsIllustrative?: boolean;
  gallery: (Photo & { caption?: string })[];
}

export const featuredProject: Project = {
  slug: "kkog-rwanda",
  title: "KKOG Rwanda",
  client: "KKOG Rwanda Ltd",
  description: "A project for KKOG Rwanda Ltd. The scope of work and project photographs are pending approval.",
  overview: [
    "KKOG Rwanda Ltd is the client for this project. A fuller overview will be added when the project details are approved for publication.",
  ],
  scope: [],
  cover: {
    src: "/images/projects/kkog/illustrative-cover.jpg",
    alt: "Illustrative aerial view of workers around timber formwork at a construction site",
    position: "center 55%",
  },
  coverIsIllustrative: true,
  gallery: [],
};

export const projects: Project[] = [featuredProject];

export function projectHref(project: Project) {
  return `/projects/${project.slug}` as const;
}
