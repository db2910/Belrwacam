import { company, officeLocation, operatingRegion } from "./company";
import { services } from "./services";

export type SocialImage = {
  src: `/images/${string}`;
  alt: string;
  width: number;
  height: number;
};

export type PageSeo = {
  title: string;
  description: string;
  image?: SocialImage;
};

export const defaultSocialImage: SocialImage = {
  src: "/images/social/belrwacam-construction-belgium-rwanda.jpg",
  alt: "BELRWACAM Ltd. Construction in Belgium and Rwanda. Based in Andrimont, Belgium.",
  width: 1200,
  height: 630,
};

export const primarySeo = {
  home: {
    title: `BELRWACAM Ltd | Construction in ${operatingRegion}`,
    description: `${company.description} Explore our work on the KKOG Rwanda warehouse.`,
  },
  about: {
    title: `About BELRWACAM Ltd | ${officeLocation}`,
    description: `Learn how BELRWACAM Ltd, based in ${officeLocation}, approaches construction, quality and safety in ${operatingRegion}.`,
  },
  services: {
    title: `Construction Services in ${operatingRegion} | BELRWACAM Ltd`,
    description: services.status === "confirmed"
      ? `Explore BELRWACAM Ltd’s construction services in ${operatingRegion} and discuss your project requirements with us.`
      : `Explore BELRWACAM Ltd’s proposed construction service areas in ${operatingRegion} and discuss your project requirements with us.`,
  },
  projects: {
    title: "Construction Projects in Rwanda | BELRWACAM Ltd",
    description: "Explore BELRWACAM Ltd’s construction portfolio in Rwanda, including the KKOG warehouse project in Kinigi, Musanze District.",
  },
  contact: {
    title: `Contact BELRWACAM Ltd | ${officeLocation}`,
    description: `Contact BELRWACAM Ltd at ${company.location.street}, ${company.location.postalCode} ${officeLocation}, for construction enquiries in ${operatingRegion}.`,
  },
} satisfies Record<string, PageSeo>;
