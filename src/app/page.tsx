import { ContactCta } from "@/components/sections/contact-cta";
import { ProjectFeature } from "@/components/sections/project-feature";
import { ServiceGrid } from "@/components/sections/service-grid";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { company } from "@/data/company";
import { featuredProject } from "@/data/projects";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Construction Company in Kigali",
  "Get to know BELRWACAM Ltd, a construction company in Kigali, Rwanda, and explore its featured KKOG Rwanda project.",
  "/",
);

export default function Home() {
  return (
    <>
      <section className="photo-banner home-hero">
        <Photo photo={company.imagery.hero} sizes="100vw" preload decorative />
        <div className="shell banner-content">
          <p className="eyebrow">Construction in Rwanda</p>
          <h1>Building a<br />better future.</h1>
          <p className="banner-description">{company.description}</p>
          <div className="actions">
            <ActionLink href="/projects">Our Projects</ActionLink>
            <ActionLink href="/contact" variant="outline">Contact Us</ActionLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split intro-split">
          <div className="media-frame">
            <Photo photo={company.imagery.company} sizes="(min-width: 48rem) 50vw, 100vw" caption={company.imagery.companyIsIllustrative ? "Illustrative site photo" : undefined} />
          </div>
          <div className="split-copy">
            <p className="eyebrow">About {company.brand.wordmark}</p>
            <h2>Construction rooted in Kigali.</h2>
            <p>{company.introduction}</p>
            <ActionLink href="/about" variant="text">About Us</ActionLink>
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="home-services">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="home-services">Our services</h2>
              {services.status === "provisional" && <p>These proposed service areas are pending company confirmation.</p>}
            </div>
            <ActionLink href="/services" variant="text">Explore services</ActionLink>
          </div>
          <ServiceGrid items={services.items} />
        </div>
      </section>

      <section className="section" aria-labelledby="featured-project">
        <div className="shell">
          <div className="section-head">
            <h2 id="featured-project">Featured project</h2>
          </div>
          <ProjectFeature project={featuredProject} />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
