export interface Photo {
  src: `/images/${string}`;
  alt: string;
  position?: string;
  provenance?: "company" | "stock";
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

export interface HeroSlide {
  title: string;
  description: string;
  photo: Photo;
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
    nameParts: readonly { letters: string; country: string; lang?: string }[];
  };
  location: {
    street: string;
    postalCode: string;
    locality: string;
    country: string;
    countryCode: string;
    postalCountry: string;
    mapUrl?: string;
  };
  contact: {
    phone?: ContactNumber;
    alternatePhone?: ContactNumber;
    email?: string;
    whatsapp?: ContactNumber & { message: string };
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
  sectors: (CompanyPrinciple & { image: Photo; projectLink: LinkItem })[];
  faqs: { question: string; answer: string; link?: LinkItem }[];
  heroSlides: readonly [HeroSlide, ...HeroSlide[]];
  cio: {
    heading: string;
    name: string;
    role: string;
    portrait: Photo;
    headline: string;
    message: string[];
  };
  imagery: {
    hero: Photo;
    company: Photo;
    coordination: Photo;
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

export const quoteHref = "/contact?enquiry=quotation#enquiry-heading";
export const operatingCountries = ["Belgium", "Rwanda", "Cameroon"] as const;
export const operatingRegion = new Intl.ListFormat("en-GB", { type: "conjunction" }).format(operatingCountries);

const location = {
  street: "Rue sous le Château 49B",
  postalCode: "4821",
  locality: "Andrimont",
  country: "Belgium",
  countryCode: "BE",
  postalCountry: "Belgique",
} satisfies Company["location"];

export const officeLocation = `${location.locality}, ${location.country}`;

const companyDescription = `BELRWACAM Ltd is a construction company based in ${officeLocation}, serving clients in ${operatingRegion}.`;

const hero: Photo = {
  src: "/images/home/hero.jpg",
  alt: "Tower crane and scaffolding at a construction site",
  position: "center 53%",
  provenance: "stock",
};

const buildingSite: Photo = {
  src: "/images/services/building.jpg",
  alt: "Construction cranes above a partially built structure",
  position: "center 59%",
  provenance: "stock",
};

const coordination: Photo = {
  src: "/images/about/site-coordination.jpg",
  alt: "Workers wearing hard hats at a construction site with safety barriers",
  position: "center 53%",
  provenance: "stock",
};

export const company: Company = {
  name: "BELRWACAM Ltd",
  description: companyDescription,
  introduction: [
    `${companyDescription} We carried out construction work for the KKOG Rwanda warehouse in Kinigi, Musanze District.`,
    "That project covered roofing, architectural installations, drainage, electrical and plumbing work, and site finishes. Explore the case study to see the scope of our work.",
  ],
  overview: [
    `${companyDescription} Our name brings together Belgium, Rwanda and Cameroun, the French name for Cameroon.`,
    "We carried out construction work for the KKOG Rwanda warehouse in Kinigi, following the client’s engineering designs and technical specifications.",
    "The proposed service areas cover new buildings, civil works, improvements to existing properties and construction coordination. The scope of those services is pending company confirmation.",
    "Our proposed approach is to agree the scope and responsibilities early, keep clients informed during construction and review the work before handover.",
  ],
  siteUrl: "https://www.belrwacam.com",
  brand: {
    wordmark: "BELRWACAM",
    descriptor: "CONSTRUCTION",
    logo: { src: "/images/branding/belrwacam-logo.webp", alt: "BELRWACAM Ltd logo", provenance: "company" },
    nameParts: [
      { letters: "BEL", country: "Belgium" },
      { letters: "RWA", country: "Rwanda" },
      { letters: "CAM", country: "Cameroun", lang: "fr" },
    ],
  },
  location,
  contact: {
    phone: { display: "+32 488 36 00 74", international: "+32488360074" },
    alternatePhone: { display: "+250 785 924 550", international: "+250785924550" },
    email: "belrwacam@gmail.com",
    whatsapp: {
      display: "+250 785 359 443",
      international: "+250785359443",
      message: "Hello BELRWACAM, I would like to discuss a construction project. Could you let me know what details you need to get started?",
    },
  },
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
    { title: "Consultation and requirements", description: "Discuss the intended use, site conditions and practical constraints with the client." },
    { title: "Planning and coordination", description: "Agree the scope, responsibilities and sequence of work before construction begins." },
    { title: "Construction and execution", description: "Coordinate site activities and discuss changes or issues as the work progresses." },
    { title: "Quality review and handover", description: "Check the work against the agreed scope and document any items to resolve at handover." },
  ],
  values: [
    { title: "Integrity", description: "Explain what has been agreed, what has changed and which decisions are still open." },
    { title: "Quality", description: "Define what finished work should meet and make time to review it." },
    { title: "Accountability", description: "Give each decision and follow-up a clear owner." },
    { title: "Innovation", description: "Use tools and methods that make information clearer or work easier to coordinate." },
    { title: "Collaboration", description: "Involve clients and site teams early when their input can prevent rework." },
  ],
  qualityAndSafety: [
    { title: "Workmanship and technical specifications", description: "Use the agreed drawings and specifications to guide the work. Review completed stages before starting work that would make them difficult to inspect." },
    { title: "Safe, responsible site management", description: "Plan access, equipment movement and site activities with workers and people nearby in mind." },
    { title: "Project coordination", description: "Clarify responsibilities, coordinate trades and discuss changes with the client before they affect the work." },
  ],
  sectors: [
    {
      title: "Industrial construction",
      description: "Our work on the KKOG Rwanda warehouse included roofing, architectural installations, building services and improvements to the surrounding site.",
      image: {
        src: "/images/projects/kkog/steel-framework.webp",
        alt: "Layers of steel beams inside an industrial building",
        position: "center 40%",
        provenance: "stock",
      },
      projectLink: { label: "See the warehouse case study", href: "/projects/kkog-rwanda" },
    },
  ],
  faqs: [
    { question: "How can I request a construction quotation?", answer: "Call our office with the project location, the work you need and any drawings or specifications you can share. The quotation form can help you prepare those details in your browser.", link: { label: "Open the quotation form", href: quoteHref } },
    { question: "What types of projects does BELRWACAM undertake?", answer: "Our portfolio includes industrial warehouse construction. Contact the office to discuss whether the work you have in mind fits the company’s current capabilities.", link: { label: "Explore our service areas", href: "/services" } },
    { question: "How can I discuss my project requirements?", answer: "Use the telephone numbers on the Contact Us page. It helps to have the site location, intended use, scope and preferred timing ready.", link: { label: "View contact details", href: "/contact" } },
    { question: "Where is BELRWACAM located?", answer: `Our office is at ${location.street}, ${location.postalCode} ${officeLocation}. We work in ${operatingRegion}.`, link: { label: "View office location", href: "/contact" } },
    { question: "Can I view examples of previous construction projects?", answer: "The KKOG Rwanda warehouse case study describes the work BELRWACAM carried out in Kinigi, Musanze District.", link: { label: "Read the project case study", href: "/projects/kkog-rwanda" } },
  ],
  heroSlides: [
    { title: "Building with quality and purpose.", description: `Based in ${officeLocation}, we work across all three countries. Talk to us about your construction project.`, photo: hero },
    { title: "Bringing projects to life.", description: "See the scope of the work we carried out for the KKOG Rwanda warehouse in Kinigi, Musanze District.", photo: coordination },
  ],
  cio: {
    heading: "Message from our CIO",
    name: "Clement Kanyemera",
    role: "Chief Information Officer",
    portrait: { src: "/images/about/clement-kanyemera-belrwacam-cio.webp", alt: "Portrait of Clement Kanyemera", position: "center 52%", provenance: "company" },
    headline: "Building today. Preparing for tomorrow.",
    message: [
      "At BELRWACAM, we believe that the future of construction lies in combining quality workmanship with innovation, effective management and the responsible use of technology.",
      "Our focus is on creating an environment where technology supports better planning, strengthens collaboration and improves the way we deliver projects. From construction site operations to organizational management, we continuously seek opportunities to improve efficiency, transparency and decision-making.",
      "As we grow, our commitment remains to deliver reliable construction solutions, build lasting relationships with our clients and contribute to Rwanda's developing infrastructure.",
    ],
  },
  imagery: {
    hero,
    company: {
      src: "/images/about/company.jpg",
      alt: "Engineers wearing hard hats review construction plans indoors",
      position: "center 50%",
      provenance: "stock",
    },
    coordination,
    aboutBanner: coordination,
    servicesBanner: buildingSite,
    projectsBanner: {
      src: "/images/projects/kkog/industrial-floor.webp",
      alt: "Wide industrial interior with overhead steelwork",
      position: "center 46%",
      provenance: "stock",
    },
    contactBanner: hero,
  },
};

const { whatsapp } = company.contact;
export const whatsappHref = whatsapp && `https://wa.me/${whatsapp.international.slice(1)}?text=${encodeURIComponent(whatsapp.message)}`;
