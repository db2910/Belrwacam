import { FrequentlyAskedQuestions, QualityCommitment, Sectors } from "@/components/sections/company-sections";
import { ContactCta } from "@/components/sections/contact-cta";
import { ConstructionApproach, WhyChoose } from "@/components/sections/construction-approach";
import { HomeHero } from "@/components/sections/home-hero";
import { ProjectFeature } from "@/components/sections/project-feature";
import { ServiceGrid } from "@/components/sections/service-grid";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { company, operatingRegion, quoteHref } from "@/data/company";
import { featuredProject } from "@/data/projects";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  `Construction in ${operatingRegion}`,
  `${company.description} Explore its warehouse construction work for KKOG Rwanda.`,
  "/",
);

export default function Home() {
  return (
    <>
      <HomeHero slides={company.heroSlides} quoteHref={quoteHref} operatingRegion={operatingRegion} />
      <section className="section" aria-labelledby="home-intro">
        <div className="shell split intro-split">
          <Reveal className="media-frame" direction="left">
            <Photo photo={company.imagery.company} sizes="(min-width: 48rem) 50vw, 100vw" />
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

      <Sectors />

      <section className="section section-soft" aria-labelledby="featured-project">
        <div className="shell">
          <Reveal className="section-head"><h2 id="featured-project">Featured project</h2></Reveal>
          <ProjectFeature project={featuredProject} />
        </div>
      </section>

      <WhyChoose />
      <QualityCommitment />
      <ConstructionApproach />
      <FrequentlyAskedQuestions />
      <ContactCta />
    </>
  );
}
