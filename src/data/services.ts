import type { Photo } from "./company";

export interface Service {
  id: string;
  name: string;
  description: string;
  overview: string;
  activities: string[];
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
      overview: "Building work starts with the intended use of the space and the conditions on site. This proposed service area covers how different stages of a new build could be coordinated from preparation to finishing.",
      activities: ["Site preparation and sequencing", "Coordination of structural work", "Finishes and handover checks"],
      image: {
        src: "/images/services/building.jpg",
        alt: "Cranes and concrete structures at a building site",
      },
    },
    {
      id: "civil",
      name: "Civil engineering",
      description: "Site preparation, earthworks and infrastructure work associated with construction projects.",
      overview: "Ground conditions, drainage and access can shape the way a site is prepared. This proposed service area covers the civil works that support a construction site and its connections.",
      activities: ["Site preparation and earthworks", "Site access and drainage considerations", "Coordination with adjoining works"],
      image: {
        src: "/images/services/civil.jpg",
        alt: "Roadwork crew beside paving machinery",
      },
    },
    {
      id: "renovation",
      name: "Renovation & refurbishment",
      description: "Repairs, upgrades and improvements that adapt existing buildings for continued use.",
      overview: "Refurbishment starts with understanding the condition of the building and what needs to change. Planning also considers how the space will be used while work is underway.",
      activities: ["Review of repair and upgrade priorities", "Planning work around site occupancy", "Coordination of finishes and alterations"],
      image: {
        src: "/images/services/renovation.jpg",
        alt: "Worker installing a window frame during a renovation",
      },
    },
    {
      id: "management",
      name: "Construction project management",
      description: "Planning tasks, coordinating site activities and tracking progress throughout construction.",
      overview: "Project coordination connects decisions about scope and timing with what happens on site. This proposed service area focuses on keeping responsibilities, progress and changes visible throughout construction.",
      activities: ["Work sequencing and schedule coordination", "Progress updates and action tracking", "Change and handover coordination"],
      image: {
        src: "/images/services/management.jpg",
        alt: "Two people in hard hats reviewing plans on a building site",
        position: "center 43%",
      },
    },
  ],
};
