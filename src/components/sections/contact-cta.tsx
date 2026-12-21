import { ActionLink } from "@/components/ui/action-link";
import { company } from "@/data/company";

export function ContactCta() {
  return (
    <section className="contact-cta">
      <div className="shell cta-inner">
        <div>
          <h2>Planning a construction project?</h2>
          <p>Get in touch with {company.name} to discuss your project.</p>
        </div>
        <ActionLink href="/contact">Contact Us</ActionLink>
      </div>
    </section>
  );
}
