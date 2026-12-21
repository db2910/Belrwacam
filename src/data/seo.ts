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
  src: "/images/social/belrwacam-construction-belgium-rwanda-cameroon.jpg",
  alt: `BELRWACAM Ltd. Construction in ${operatingRegion}. Based in ${officeLocation}.`,
  width: 1200,
  height: 630,
};

export const primarySeo = {
  home: {
    title: `BELRWACAM Ltd | Construction in ${operatingRegion}`,
    description: company.description,
  },
  about: {
    title: `About BELRWACAM Ltd | ${officeLocation}`,
    description: `Learn how BELRWACAM Ltd, based in ${officeLocation}, approaches construction, quality and safety in ${operatingRegion}.`,
  },
  services: {
    title: `Construction Services | ${operatingRegion}`,
    description: services.status === "confirmed"
      ? `Explore BELRWACAM Ltd’s construction services in ${operatingRegion} and discuss your project requirements with us.`
      : `Explore BELRWACAM Ltd’s proposed construction service areas in ${operatingRegion} and discuss your project requirements with us.`,
  },
  projects: {
    title: "Construction Projects | BELRWACAM Ltd",
    description: `See our work on the KKOG Rwanda warehouse in Kinigi, Musanze District. BELRWACAM Ltd operates in ${operatingRegion}.`,
  },
  contact: {
    title: `Contact BELRWACAM Ltd | ${officeLocation}`,
    description: `Contact BELRWACAM Ltd at ${company.location.street}, ${company.location.postalCode} ${officeLocation}. Project enquiries in ${operatingRegion}.`,
  },
} satisfies Record<string, PageSeo>;
