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

interface CompanyPrinciple {
  title: string;
  description: string;
}

interface Company {
  name: string;
  description: string;
  introduction: string[];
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
  valuesStatus: "provisional" | "confirmed";
  approach: CompanyPrinciple[];
  constructionSteps: CompanyPrinciple[];
  values: CompanyPrinciple[];
  qualityAndSafety: CompanyPrinciple[];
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
    coordination: Photo;
    coordinationIsIllustrative: boolean;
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

export const enquiryTypes = [
  { value: "general", label: "General enquiry" },
  { value: "construction", label: "Construction project" },
  { value: "quotation", label: "Request a quotation" },
  { value: "partnership", label: "Partnership opportunity" },
  { value: "other", label: "Other" },
] as const;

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
  introduction: [
    "BELRWACAM Ltd is a construction company based in Kicukiro, Kigali. Its portfolio includes a project for KKOG Rwanda Ltd.",
    "Our proposed approach starts with understanding the client’s requirements, then focuses on coordinating the work, considering site risks and reviewing what is delivered.",
  ],
  overview: [
    "BELRWACAM Ltd is a construction company based in Kicukiro, Kigali, Rwanda. Its portfolio includes a project for KKOG Rwanda Ltd.",
    "The proposed service areas cover new buildings, civil works, improvements to existing properties and construction coordination. The scope of those services is pending company confirmation.",
    "Our proposed approach is to agree the scope and responsibilities early, keep clients informed during construction and review the work before handover.",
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
  valuesStatus: "provisional",
  approach: [
    { title: "Quality workmanship", description: "Set clear workmanship standards and check completed work against the agreed requirements." },
    { title: "Safety", description: "Plan for site risks and make safety a part of everyday decisions on site." },
    { title: "Project coordination", description: "Clarify who is responsible for each part of the work and raise scheduling or site issues early." },
    { title: "Client communication", description: "Discuss expectations at the outset and explain how changes affect the scope or sequence of work." },
    { title: "Responsible project delivery", description: "Plan the use of materials, time and resources with care and consider how work affects its surroundings." },
  ],
  constructionSteps: [
    { title: "Understand requirements", description: "Discuss the intended use, site conditions and practical constraints with the client." },
    { title: "Plan and coordinate", description: "Agree the scope, responsibilities and sequence of work before construction begins." },
    { title: "Carry out the work", description: "Coordinate site activities and discuss changes or issues as the work progresses." },
    { title: "Review and hand over", description: "Check the work against the agreed scope and document any items to resolve at handover." },
  ],
  values: [
    { title: "Integrity", description: "Explain what has been agreed, what has changed and which decisions are still open." },
    { title: "Quality", description: "Define what finished work should meet and make time to review it." },
    { title: "Accountability", description: "Give each decision and follow-up a clear owner." },
    { title: "Innovation", description: "Use tools and methods that make information clearer or work easier to coordinate." },
    { title: "Collaboration", description: "Involve clients and site teams early when their input can prevent rework." },
  ],
  qualityAndSafety: [
    { title: "Check work at each stage", description: "Agree the requirements in advance and use inspections or reviews to identify issues before they carry over to later work." },
    { title: "Address site risks early", description: "Consider access, equipment movement and the people using or working near a site when planning activities." },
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
    coordination: {
      src: "/images/about/site-coordination.jpg",
      alt: "Workers wearing hard hats at a construction site with safety barriers",
      position: "center 53%",
    },
    coordinationIsIllustrative: true,
    aboutBanner: buildingSite,
    servicesBanner: buildingSite,
    projectsBanner: buildingSite,
    contactBanner: hero,
  },
};

export const officeLocation = [
  company.location.district,
  company.location.city,
  company.location.country,
].join(", ");
