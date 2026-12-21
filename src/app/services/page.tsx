import { Check } from "lucide-react";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

const description = services.status === "provisional"
  ? "Explore the proposed construction service areas for BELRWACAM Ltd."
  : "Explore the construction services offered by BELRWACAM Ltd.";
export const metadata = pageMetadata("Services", description, "/services", company.imagery.servicesBanner);

export default function ServicesPage() {
  const provisional = services.status === "provisional";

  return (
    <>
      <PageBanner title="Services" description={description} photo={company.imagery.servicesBanner} />
      <section className="section service-sections" aria-labelledby="services-heading">
        <div className="shell">
          <Reveal className="section-head">
            <div>
              <h2 id="services-heading">Construction services</h2>
              {provisional && <p>These service categories and activities are pending company confirmation.</p>}
            </div>
          </Reveal>
          <nav className="service-index" aria-label="Service areas">
            <ul>{services.items.map(({ id, name }) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul>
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
