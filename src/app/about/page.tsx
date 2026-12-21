import { CircleCheck, Handshake, Lightbulb, ScanFace, ShieldCheck, Target, UserRound, Waypoints } from "lucide-react";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/metadata";

const description = "Get to know BELRWACAM Ltd, a construction company based in Kigali, Rwanda.";
export const metadata = pageMetadata("About Us", description, "/about", company.imagery.aboutBanner);

const valueIcons = [Handshake, CircleCheck, ScanFace, Lightbulb, Waypoints];

export default function About() {
  const { cio } = company;
  const hasCioMessage = Boolean(cio.name && cio.message.length);

  return (
    <>
      <PageBanner title="About Us" description={description} photo={company.imagery.aboutBanner} />

      <section className="section" aria-labelledby="company-overview">
        <div className="shell split">
          <Reveal className="split-copy" direction="left">
            <h2 id="company-overview">Company overview</h2>
            {company.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
          <Reveal className="media-frame" direction="right">
            <Photo photo={company.imagery.company} sizes="(min-width: 48rem) 50vw, 100vw" caption={company.imagery.companyIsIllustrative ? "Illustrative site photo" : undefined} />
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

      <section className="section section-tint" aria-labelledby="quality-safety">
        <div className="shell split">
          <Reveal className="media-frame" direction="left">
            <Photo photo={company.imagery.coordination} sizes="(min-width: 48rem) 48vw, 100vw" caption={company.imagery.coordinationIsIllustrative ? "Illustrative site photo" : undefined} />
          </Reveal>
          <Reveal className="split-copy" direction="right">
            <h2 id="quality-safety">Commitment to quality and safety</h2>
            {company.approachStatus === "provisional" && <p>Proposed priorities for site planning and review, pending company approval.</p>}
            <ul className="quality-list">
              {company.qualityAndSafety.map(({ title, description }) => (
                <li key={title}>
                  <ShieldCheck size={22} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="cio">
        <div className="shell cio-layout">
          <Reveal className="cio-portrait" direction="left">
            {cio.portrait ? (
              <Photo photo={cio.portrait} sizes="(min-width: 48rem) 32vw, 100vw" />
            ) : (
              <div className="portrait-placeholder">
                <UserRound size={68} strokeWidth={1.1} aria-hidden="true" />
                <p>Official portrait pending</p>
              </div>
            )}
          </Reveal>
          <Reveal className="cio-copy" direction="right">
            <h2 id="cio">Message from our CIO</h2>
            {hasCioMessage ? (
              <blockquote>{cio.message.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</blockquote>
            ) : (
              <p>The approved message will cover how BELRWACAM plans to use technology and innovation to improve day-to-day operations and construction quality.</p>
            )}
            <div className="cio-signature">
              <strong>{cio.name ?? "Name pending confirmation"}</strong>
              <span>{cio.role}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
