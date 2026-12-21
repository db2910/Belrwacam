import { ClipboardCheck, HardHat, Handshake, ListChecks, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";

const approachIcons = [ClipboardCheck, ShieldCheck, ListChecks, Handshake, HardHat];

export function WhyChoose() {
  return (
    <section className="section section-tint" aria-labelledby="why-choose">
      <div className="shell approach-layout">
        <Reveal direction="left" className="approach-intro">
          <h2 id="why-choose">Why choose {company.brand.wordmark}?</h2>
          {company.approachStatus === "provisional" && <p>These proposed priorities are pending company approval.</p>}
          <div className="media-frame coordination-image">
            <Photo
              photo={company.imagery.coordination}
              sizes="(min-width: 48rem) 40vw, 100vw"
              caption={company.imagery.coordinationIsIllustrative ? "Illustrative site photo" : undefined}
            />
          </div>
        </Reveal>
        <ul className="approach-grid">
          {company.approach.map(({ title, description }, index) => {
            const Icon = approachIcons[index] ?? ClipboardCheck;
            return (
              <Reveal as="li" key={title} delay={Math.min(index, 4) * 0.05}>
                <span className="principle-icon"><Icon size={22} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function ConstructionApproach() {
  return (
    <section className="section section-soft" aria-labelledby="construction-approach">
      <div className="shell">
        <Reveal className="section-head">
          <div>
            <h2 id="construction-approach">Our construction approach</h2>
            {company.approachStatus === "provisional" && <p>A proposed process for taking work from the initial brief to handover, pending company approval.</p>}
          </div>
        </Reveal>
        <ol className="process-grid" role="list">
          {company.constructionSteps.map(({ title, description }, index) => (
            <Reveal as="li" key={title} delay={Math.min(index, 3) * 0.07}>
              <span className="process-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
