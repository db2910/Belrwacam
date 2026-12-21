import { ClipboardCheck, HardHat, Handshake, ShieldCheck, Target, UserRound } from "lucide-react";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { Photo } from "@/components/ui/photo";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/metadata";

const description = "Get to know BELRWACAM Ltd, a construction company based in Kigali, Rwanda.";
export const metadata = pageMetadata("About Us", description, "/about", company.imagery.aboutBanner);

const approachIcons = [ClipboardCheck, HardHat, ShieldCheck, Handshake, Target];

export default function About() {
  const { cio } = company;
  const hasCioMessage = Boolean(cio.name && cio.message.length);

  return (
    <>
      <PageBanner title="About Us" description={description} photo={company.imagery.aboutBanner} />

      <section className="section">
        <div className="shell split">
          <div className="split-copy">
            <h2>Company overview</h2>
            {company.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="media-frame">
            <Photo photo={company.imagery.company} sizes="(min-width: 48rem) 50vw, 100vw" caption={company.imagery.companyIsIllustrative ? "Illustrative site photo" : undefined} />
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="direction">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="direction">Mission and vision</h2>
              {company.directionStatus === "provisional" && <p>Proposed statements pending company approval.</p>}
            </div>
          </div>
          <div className="mission-grid">
            <article className="panel">
              <h3>Our mission</h3>
              <p>{company.mission}</p>
            </article>
            <article className="panel">
              <h3>Our vision</h3>
              <p>{company.vision}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approach">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="approach">Our approach</h2>
              {company.approachStatus === "provisional" && <p>Proposed principles for construction delivery, pending company approval.</p>}
            </div>
          </div>
          <ul className="approach-grid">
            {company.approach.map(({ title, description }, index) => {
              const Icon = approachIcons[index] ?? ClipboardCheck;
              return (
                <li key={title}>
                  <Icon size={22} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="cio">
        <div className="shell cio-layout">
          <div className="cio-portrait">
            {cio.portrait ? (
              <Photo photo={cio.portrait} sizes="(min-width: 48rem) 32vw, 100vw" />
            ) : (
              <div className="portrait-placeholder">
                <UserRound size={68} strokeWidth={1.1} aria-hidden="true" />
                <p>Official portrait pending</p>
              </div>
            )}
          </div>
          <div className="cio-copy">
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
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
