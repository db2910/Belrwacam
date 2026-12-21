import type { Photo } from "./company";

export interface Service {
  id: string;
  name: string;
  description: string;
  image: Photo;
}

export interface ServiceContent {
  status: "provisional" | "confirmed";
  items: Service[];
}

export const services: ServiceContent = {
  status: "provisional",
  items: [
    {
      id: "building",
      name: "Building construction",
      description: "New building work, from preparing the site to coordinating structural work and finishes.",
      image: {
        src: "/images/services/building.jpg",
        alt: "Cranes and concrete structures at a building site",
      },
    },
    {
      id: "civil",
      name: "Civil engineering",
      description: "Site preparation, earthworks and infrastructure work associated with construction projects.",
      image: {
        src: "/images/services/civil.jpg",
        alt: "Roadwork crew beside paving machinery",
      },
    },
    {
      id: "renovation",
      name: "Renovation & refurbishment",
      description: "Repairs, upgrades and improvements that adapt existing buildings for continued use.",
      image: {
        src: "/images/services/renovation.jpg",
        alt: "Worker installing a window frame during a renovation",
      },
    },
    {
      id: "management",
      name: "Construction project management",
      description: "Planning tasks, coordinating site activities and tracking progress throughout construction.",
      image: {
        src: "/images/services/management.jpg",
        alt: "Two people in hard hats reviewing plans on a building site",
        position: "center 43%",
      },
    },
  ],
};
