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
  gallery: GalleryPhoto[];
}

export type GalleryPhoto = Photo & { caption?: string };

export const featuredProject: Project = {
  slug: "kkog-rwanda",
  title: "KKOG Rwanda",
  client: "KKOG Rwanda Ltd",
  description: "BELRWACAM Ltd’s featured portfolio entry is a project for KKOG Rwanda Ltd. The case study identifies the client. The scope of work and project photography are pending approval.",
  overview: [
    "BELRWACAM Ltd’s portfolio includes this project for KKOG Rwanda Ltd.",
    "The project overview and scope are awaiting approval for publication.",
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
