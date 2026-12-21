import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";
import { quoteHref } from "@/data/company";

export function ContactCta() {
  return (
    <section className="contact-cta">
      <div className="shell cta-inner">
        <Reveal>
          <h2>Discuss your construction requirements</h2>
          <p>Share where you plan to build, the work you have in mind and your intended timing.</p>
        </Reveal>
        <Reveal direction="right"><ActionLink href={quoteHref}>Request a Quote</ActionLink></Reveal>
      </div>
    </section>
  );
}
