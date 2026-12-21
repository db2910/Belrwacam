import { ContactCta } from "@/components/sections/contact-cta";
import { ConstructionApproach, WhyChoose } from "@/components/sections/construction-approach";
import { ProjectFeature } from "@/components/sections/project-feature";
import { ServiceGrid } from "@/components/sections/service-grid";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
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
          <Reveal className="hero-heading" trigger="load">
            <p className="eyebrow">Construction in Rwanda</p>
            <h1>Construction rooted in Kigali.</h1>
          </Reveal>
          <Reveal trigger="load" delay={0.08}>
            <p className="banner-description">Meet {company.name}, explore our {services.status === "provisional" ? "proposed " : ""}construction services and view our featured project for {featuredProject.client}.</p>
          </Reveal>
          <Reveal className="actions" trigger="load" delay={0.16}>
            <ActionLink href="/projects">Explore our projects</ActionLink>
            <ActionLink href="/contact" variant="outline">Discuss your project</ActionLink>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="home-intro">
        <div className="shell split intro-split">
          <Reveal className="media-frame" direction="left">
            <Photo photo={company.imagery.company} sizes="(min-width: 48rem) 50vw, 100vw" caption={company.imagery.companyIsIllustrative ? "Illustrative site photo" : undefined} />
          </Reveal>
          <Reveal className="split-copy" direction="right">
            <h2 id="home-intro">About {company.brand.wordmark}</h2>
            {company.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <ActionLink href="/about" variant="text">More about the company</ActionLink>
          </Reveal>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="home-services">
        <div className="shell">
          <Reveal className="section-head">
            <div>
              <h2 id="home-services">Our services</h2>
              {services.status === "provisional" && <p>These proposed service areas are pending company confirmation.</p>}
            </div>
            <ActionLink href="/services" variant="text">Explore all services</ActionLink>
          </Reveal>
          <ServiceGrid items={services.items} />
        </div>
      </section>

      <WhyChoose />

      <section className="section" aria-labelledby="featured-project">
        <div className="shell">
          <Reveal className="section-head">
            <h2 id="featured-project">Featured project</h2>
          </Reveal>
          <ProjectFeature project={featuredProject} />
        </div>
      </section>

      <ConstructionApproach />
      <ContactCta />
    </>
  );
}
