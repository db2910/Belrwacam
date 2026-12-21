import { CircleCheck, Handshake, Lightbulb, ScanFace, Target, Waypoints } from "lucide-react";
import { QualityCommitment } from "@/components/sections/company-sections";
import { ConstructionApproach } from "@/components/sections/construction-approach";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";
import { primarySeo } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

const description = company.description;
export const metadata = pageMetadata(primarySeo.about, "/about");

const valueIcons = [Handshake, CircleCheck, ScanFace, Lightbulb, Waypoints];

export default function About() {
  const { cio } = company;

  return (
    <>
      <PageBanner title="About Us" path="/about" description={description} photo={company.imagery.aboutBanner} />

      <section className="section" aria-labelledby="company-overview">
        <div className="shell split">
          <Reveal className="split-copy" direction="left">
            <h2 id="company-overview">Company overview</h2>
            {company.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
          <Reveal className="media-frame" direction="right">
            <Photo photo={company.imagery.company} sizes="(min-width: 48rem) 50vw, 100vw" />
          </Reveal>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="direction">
        <div className="shell">
          <Reveal className="section-head">
            <div>
              <h2 id="direction">Mission and vision</h2>
              {company.directionStatus === "provisional" && <p>Proposed statements pending company approval.</p>}
            </div>
          </Reveal>
          <div className="mission-grid">
            <Reveal className="panel mission-panel" direction="left">
              <Target size={26} aria-hidden="true" />
              <h3>Our mission</h3>
              <p>{company.mission}</p>
            </Reveal>
            <Reveal className="panel mission-panel" direction="right">
              <Lightbulb size={26} aria-hidden="true" />
              <h3>Our vision</h3>
              <p>{company.vision}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="core-values">
        <div className="shell values-layout">
          <Reveal className="split-copy">
            <h2 id="core-values">Core values</h2>
            {company.valuesStatus === "provisional" && <p>Proposed values for working with clients, project partners and site teams. Pending company approval.</p>}
          </Reveal>
          <ul className="values-grid">
            {company.values.map(({ title, description }, index) => {
              const Icon = valueIcons[index] ?? CircleCheck;
              return (
                <Reveal as="li" key={title} delay={Math.min(index, 4) * 0.045}>
                  <Icon size={22} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <QualityCommitment />
      <ConstructionApproach />

      <section className="section" id="cio-section" aria-labelledby="cio">
        <div className="shell cio-layout">
          <Reveal className="cio-portrait" direction="left">
            <Photo photo={cio.portrait} sizes="(min-width: 72rem) 368px, (min-width: 48rem) 32vw, (min-width: 30rem) 368px, 82vw" />
          </Reveal>
          <Reveal className="cio-copy" direction="right" delay={0.08}>
            <h2 className="eyebrow" id="cio">{cio.heading}</h2>
            <h3 className="cio-headline">{cio.headline}</h3>
            <blockquote>{cio.message.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</blockquote>
            <div className="cio-signature">
              <strong>{cio.name}</strong>
              <span>{cio.role}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
