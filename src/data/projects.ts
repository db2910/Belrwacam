import type { Photo } from "./company";
import type { PageSeo } from "./seo";

export interface Project {
  slug: string;
  title: string;
  client: string;
  clientLogo?: Photo;
  contractor?: string;
  description: string;
  overview: string[];
  scope: { title: string; activities: string[] }[];
  category?: string;
  type?: string;
  location?: string;
  status?: string;
  seo?: PageSeo;
  indexable?: boolean;
  lastModified?: string;
  relatedServices?: string[];
  cover: Photo;
  gallery: GalleryPhoto[];
}

export type GalleryPhoto = Photo & { caption?: string };

export const featuredProject: Project = {
  slug: "kkog-rwanda",
  title: "KKOG Rwanda Warehouse Construction",
  client: "KKOG Rwanda Ltd",
  clientLogo: { src: "/images/projects/kkog/KKOG logo.png", alt: "KKOG logo", provenance: "company" },
  contractor: "BELRWACAM Ltd",
  description: "Construction work for a warehouse in Kinigi, Musanze District, including roofing, drainage, building services and site finishes.",
  overview: [
    "The KKOG Rwanda Warehouse Construction Project involved the development of a functional warehouse facility in Kinigi, Musanze District.",
    "BELRWACAM Ltd was responsible for executing construction works in accordance with the client’s engineering designs and technical specifications.",
    "The project scope encompassed roofing, external works, architectural installations, drainage infrastructure, landscaping, electrical and plumbing installations, and final building finishes.",
  ],
  scope: [
    {
      title: "Roofing and architectural installations",
      activities: [
        "Roofing sheet installation and associated structural works.",
        "Installation of aluminium doors, windows and partitions.",
        "Installation of gates.",
      ],
    },
    {
      title: "Groundworks and external infrastructure",
      activities: [
        "Parking area excavation and pavement installation.",
        "Drainage infrastructure.",
        "Entrance and stone retaining walls.",
        "Landscaping and external site improvements.",
      ],
    },
    {
      title: "Building services and finishes",
      activities: [
        "Painting, tiling and installation of fittings.",
        "Plumbing installations.",
        "Electrical installations.",
        "Septic tank construction.",
      ],
    },
  ],
  category: "Commercial and Industrial Construction",
  type: "Warehouse Construction",
  location: "Nyonirima, Kinigi, Musanze District, Rwanda",
  relatedServices: ["building", "civil"],
  seo: {
    title: "KKOG Warehouse Construction in Musanze | BELRWACAM",
    description: "Discover BELRWACAM’s KKOG Rwanda warehouse construction project in Kinigi, Musanze, including roofing, external works, installations and building finishes.",
    image: {
      src: "/images/social/kkog-warehouse-case-study.jpg",
      alt: "KKOG and BELRWACAM Ltd logos on the warehouse construction case study cover",
      width: 1200,
      height: 630,
    },
  },
  cover: {
    src: "/images/projects/kkog/warehouse-interior.webp",
    alt: "Open warehouse interior with white structural columns and roof lights",
    position: "center 44%",
    provenance: "stock",
  },
  gallery: [
    { src: "/images/projects/kkog/steel-framework.webp", alt: "Layers of steel beams inside an industrial building", caption: "Steel framework with light filtering through the roof.", provenance: "stock" },
    { src: "/images/projects/kkog/metal-frame.webp", alt: "Rows of red columns supporting an open metal roof frame", caption: "Rows of columns beneath an open metal roof frame.", provenance: "stock" },
    { src: "/images/projects/kkog/unfinished-structure.webp", alt: "Unfinished building interior viewed through a doorway", caption: "An unfinished floor and exposed roof structure.", provenance: "stock" },
    { src: "/images/projects/kkog/industrial-floor.webp", alt: "Wide industrial interior with painted floor markings and overhead steelwork", caption: "An industrial floor with painted markings and overhead steelwork.", provenance: "stock" },
  ],
};

export const projects: Project[] = [featuredProject];

export function projectHref(project: Project) {
  return `/projects/${project.slug}` as const;
}
