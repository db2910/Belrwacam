import { Check } from "lucide-react";
import Link from "next/link";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { ActionLink } from "@/components/ui/action-link";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";
import { projectHref, projects } from "@/data/projects";
import { primarySeo } from "@/data/seo";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { confirmedServiceStructuredData } from "@/lib/structured-data";

const description = services.status === "provisional"
  ? "Explore the proposed construction service areas for BELRWACAM Ltd."
  : "Explore the construction services offered by BELRWACAM Ltd.";
export const metadata = pageMetadata(primarySeo.services, "/services");

export default function ServicesPage() {
  const provisional = services.status === "provisional";
  const structuredData = confirmedServiceStructuredData();

  return (
    <>
      <PageBanner title="Services" path="/services" description={description} photo={company.imagery.servicesBanner} />
      {structuredData && <JsonLd data={structuredData} />}
      <section className="section service-sections" aria-labelledby="services-heading">
        <div className="shell">
          <Reveal className="section-head">
            <div>
              <h2 id="services-heading">Construction services</h2>
              {provisional && <p>These service categories and activities are pending company confirmation.</p>}
            </div>
          </Reveal>
          <nav className="service-index" aria-label="Service areas">
            <ul>{services.items.map(({ id, name }) => <li key={id}><Link href={`#${id}`}>{name}</Link></li>)}</ul>
          </nav>
          {services.items.map(({ id, name, overview, activities, image }) => (
            <article className="service-detail" key={id} id={id} aria-labelledby={`${id}-title`}>
              <Reveal className="service-detail-image" direction="left">
                <Photo photo={image} sizes="(min-width: 48rem) 50vw, 100vw" />
              </Reveal>
              <Reveal className="service-detail-copy" direction="right">
                <h3 id={`${id}-title`}>{name}</h3>
                <p>{overview}</p>
                <h4>{provisional ? "Proposed activities" : "Key activities"}</h4>
                <ul>
                  {activities.map((activity) => <li key={activity}><Check size={17} aria-hidden="true" />{activity}</li>)}
                </ul>
                {projects.filter(project => project.relatedServices?.includes(id)).map(project => (
                  <ActionLink key={project.slug} href={projectHref(project)} variant="text">View {project.title} case study</ActionLink>
                ))}
                <ActionLink href="/contact" variant="text">Discuss {name.toLowerCase()}</ActionLink>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
