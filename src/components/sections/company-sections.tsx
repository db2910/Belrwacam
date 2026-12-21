import { ChevronDown, ShieldCheck } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";

export function Sectors() {
  if (!company.sectors.length) return null;

  return (
    <section className="section sector-section" aria-labelledby="sectors">
      <div className="shell">
        <Reveal className="section-head"><h2 id="sectors">Sectors we serve</h2></Reveal>
        <div className="sector-list">
          {company.sectors.map(({ title, description, image, projectLink }) => (
            <article className="sector-entry" key={title}>
              <Reveal className="sector-image" direction="left">
                <Photo photo={image} sizes="(min-width: 48rem) 38vw, 100vw" />
              </Reveal>
              <Reveal className="sector-copy" direction="right">
                <h3>{title}</h3>
                <p>{description}</p>
                <ActionLink href={projectLink.href} variant="text">{projectLink.label}</ActionLink>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QualityCommitment() {
  return (
    <section className="section section-tint" aria-labelledby="quality-safety">
      <div className="shell split quality-layout">
        <Reveal className="media-frame" direction="left">
          <Photo photo={company.imagery.coordination} sizes="(min-width: 48rem) 48vw, 100vw" />
        </Reveal>
        <Reveal className="split-copy" direction="right">
          <h2 id="quality-safety">Quality and safety commitment</h2>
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
  );
}

export function FrequentlyAskedQuestions() {
  return (
    <section className="section" aria-labelledby="faqs">
      <div className="shell faq-layout">
        <Reveal><h2 id="faqs">Frequently asked questions</h2></Reveal>
        <Reveal className="faq-list" delay={0.06}>
          {company.faqs.map(({ question, answer, link }, index) => (
            <details name="home-faq" key={question} open={index === 0}>
              <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
              <div className="faq-answer">
                <p>{answer}</p>
                {link && <ActionLink href={link.href} variant="text">{link.label}</ActionLink>}
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
