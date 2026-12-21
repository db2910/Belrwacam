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
  src: "/images/social/belrwacam-construction-rwanda.jpg",
  alt: "BELRWACAM Ltd logo and title beside a construction worksite",
  width: 1200,
  height: 630,
};

export const primarySeo = {
  home: {
    title: "BELRWACAM Ltd | Construction Company in Rwanda",
    description: "BELRWACAM Ltd is a construction company based in Kigali, Rwanda. Explore our approach to construction and our warehouse project for KKOG Rwanda.",
  },
  about: {
    title: "About BELRWACAM Ltd | Construction Company in Kigali",
    description: "Learn about BELRWACAM Ltd, a construction company based in Kicukiro, Kigali, and explore our company values, approach to quality and technology.",
  },
  services: {
    title: "Construction Services in Rwanda | BELRWACAM Ltd",
    description: services.status === "confirmed"
      ? "Explore BELRWACAM Ltd’s construction services in Rwanda, with information about the work we undertake and how to discuss project requirements."
      : "Explore proposed construction service areas at BELRWACAM Ltd in Rwanda and discuss the scope and requirements of your project.",
  },
  projects: {
    title: "Construction Projects in Rwanda | BELRWACAM Ltd",
    description: "Explore BELRWACAM Ltd’s construction portfolio in Rwanda, including the KKOG warehouse project in Kinigi, Musanze District.",
  },
  contact: {
    title: "Contact BELRWACAM Ltd | Construction Company in Kigali",
    description: "Contact BELRWACAM Ltd in Kicukiro, Kigali, Rwanda, to discuss construction requirements, project enquiries and quotation requests.",
  },
} satisfies Record<string, PageSeo>;
