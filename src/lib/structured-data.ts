import { company, operatingCountries } from "@/data/company";
import type { Project } from "@/data/projects";
import { services } from "@/data/services";
import { siteUrl } from "./metadata";

export const organizationId = siteUrl("/#organization");
export const websiteId = siteUrl("/#website");

export function siteStructuredData() {
  const { logo } = company.brand;
  const { phone, alternatePhone, email } = company.contact;
  const { street, district, city, countryCode, mapUrl } = company.location;
  const telephones = [phone?.international, alternatePhone?.international].filter(Boolean);
  const socialUrls = company.socialLinks.map(link => link.href);
  const areaServed = operatingCountries.map(name => ({ "@type": "Country", name }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "HomeAndConstructionBusiness"],
        "@id": organizationId,
        name: company.name,
        legalName: company.name,
        url: siteUrl(),
        description: company.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: `${district}, ${city}`,
          addressCountry: countryCode,
          ...(street && { streetAddress: street }),
        },
        areaServed,
        ...(logo && { logo: siteUrl(logo.src) }),
        ...(telephones.length > 0 && { telephone: telephones }),
        ...(email && { email }),
        ...(mapUrl && { hasMap: mapUrl }),
        ...(socialUrls.length > 0 && { sameAs: socialUrls }),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl(),
        name: company.name,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function breadcrumbStructuredData(crumbs: { label: string; href: string }[]) {
  const current = crumbs[crumbs.length - 1];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": siteUrl(`${current.href}#breadcrumb`),
    itemListElement: crumbs.map(({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: siteUrl(href),
    })),
  };
}

export function confirmedServiceStructuredData() {
  if (services.status !== "confirmed" || services.items.length === 0) return undefined;

  return {
    "@context": "https://schema.org",
    "@graph": services.items.map(service => ({
      "@type": "Service",
      "@id": siteUrl(`/services#${service.id}`),
      url: siteUrl(`/services#${service.id}`),
      name: service.name,
      serviceType: service.name,
      description: service.description,
      provider: { "@id": organizationId },
    })),
  };
}

export function projectStructuredData(project: Project, path: string) {
  const approvedImages = [project.cover, ...project.gallery]
    .filter(image => image.provenance === "company")
    .map(image => siteUrl(image.src));

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": siteUrl(`${path}#webpage`),
    url: siteUrl(path),
    name: project.title,
    description: project.description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    breadcrumb: { "@id": siteUrl(`${path}#breadcrumb`) },
    ...(project.location && { about: { "@type": "Place", name: project.location } }),
    ...(approvedImages.length > 0 && { image: approvedImages }),
  };
}
