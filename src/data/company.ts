export interface Photo {
  src: `/images/${string}`;
  alt: string;
  position?: string;
}

export interface ContactNumber {
  display: string;
  international: `+${number}`;
}

interface LinkItem {
  label: string;
  href: string;
}

interface Company {
  name: string;
  description: string;
  introduction: string;
  overview: string[];
  siteUrl: string;
  brand: {
    wordmark: string;
    descriptor: string;
    logo?: Photo;
    lightLogo?: Photo;
  };
  location: {
    district: string;
    city: string;
    country: string;
    countryCode: string;
    street?: string;
    mapUrl?: string;
  };
  contact: {
    phone?: ContactNumber;
    email?: string;
    whatsapp?: ContactNumber;
    hours?: string;
  };
  socialLinks: LinkItem[];
  mission: string;
  vision: string;
  directionStatus: "provisional" | "confirmed";
  approachStatus: "provisional" | "confirmed";
  approach: { title: string; description: string }[];
  cio: {
    name?: string;
    role: string;
    portrait?: Photo;
    message: string[];
  };
  imagery: {
    hero: Photo;
    company: Photo;
    companyIsIllustrative: boolean;
    aboutBanner: Photo;
    servicesBanner: Photo;
    projectsBanner: Photo;
    contactBanner: Photo;
  };
}

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
] as const satisfies readonly LinkItem[];

const hero: Photo = {
  src: "/images/home/hero.jpg",
  alt: "Tower crane and scaffolding at a construction site",
  position: "center 53%",
};

const buildingSite: Photo = {
  src: "/images/services/building.jpg",
  alt: "Construction cranes above a partially built structure",
  position: "center 59%",
};

export const company: Company = {
  name: "BELRWACAM Ltd",
  description: "BELRWACAM Ltd is a construction company based in Kigali, Rwanda.",
  introduction: "Based in Kicukiro, BELRWACAM Ltd is a construction company whose proposed approach emphasizes careful planning, clear communication and attention to workmanship.",
  overview: [
    "BELRWACAM Ltd is a construction company based in Kicukiro, Kigali, Rwanda. Its portfolio includes a project for KKOG Rwanda Ltd.",
    "The proposed approach emphasizes clear communication and careful planning, with attention to workmanship, site safety and the responsibilities of each project.",
  ],
  siteUrl: "https://www.belrwacam.com",
  brand: { wordmark: "BELRWACAM", descriptor: "CONSTRUCTION" },
  location: {
    district: "Kicukiro",
    city: "Kigali",
    country: "Rwanda",
    countryCode: "RW",
  },
  contact: {},
  socialLinks: [],
  mission: "To carry out construction work with care, clear communication and attention to the needs of each client.",
  vision: "To contribute to Rwanda’s built environment through responsible construction and the practical use of technology.",
  directionStatus: "provisional",
  approachStatus: "provisional",
  approach: [
    { title: "Quality workmanship", description: "Set clear workmanship standards and check completed work against the agreed requirements." },
    { title: "Safety", description: "Plan for site risks and make safety a part of everyday decisions on site." },
    { title: "Professionalism", description: "Clarify responsibilities, communicate decisions and raise issues early." },
    { title: "Client satisfaction", description: "Discuss expectations at the outset and keep clients informed as work progresses." },
    { title: "Responsible project delivery", description: "Plan the use of materials, time and resources with care and consider how work affects its surroundings." },
  ],
  cio: {
    role: "Chief Information Officer",
    message: [],
  },
  imagery: {
    hero,
    company: {
      src: "/images/about/company.jpg",
      alt: "Engineers wearing hard hats review construction plans indoors",
      position: "center 50%",
    },
    companyIsIllustrative: true,
    aboutBanner: hero,
    servicesBanner: buildingSite,
    projectsBanner: hero,
    contactBanner: buildingSite,
  },
};

export const officeLocation = [
  company.location.district,
  company.location.city,
  company.location.country,
].join(", ");
