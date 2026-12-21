import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { PageBanner } from "@/components/sections/page-banner";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { company, enquiryTypes, whatsappHref } from "@/data/company";
import { primarySeo } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(primarySeo.contact, "/contact");

export default function ContactPage() {
  const { email, phone, alternatePhone, whatsapp, hours } = company.contact;
  const { locality, mapUrl, postalCode, postalCountry, street } = company.location;
  const postalLocality = `${postalCode} ${locality}`;
  const postalAddress = `${street}, ${postalLocality}, ${postalCountry}`;
  const locationLink = mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(postalAddress)}`;

  return (
    <>
      <PageBanner title="Contact Us" path="/contact" description="Talk to BELRWACAM Ltd about the site, scope and timing of your construction project." photo={company.imagery.contactBanner} />
      <section className="section section-soft">
        <div className="shell contact-layout">
          <Reveal className="contact-information" direction="left">
            <div className="contact-details">
              <h2>Contact details</h2>
              <dl>
                <div>
                  <dt><MapPin size={21} aria-hidden="true" />Office location</dt>
                  <dd>
                    <address>
                      <strong>{company.name}</strong>
                      <span>{street}</span>
                      <span>{postalLocality}</span>
                      <span lang="fr">{postalCountry}</span>
                    </address>
                    <a className="text-link" href={locationLink}>
                      {mapUrl ? "View office on Google Maps" : "Find the address on Google Maps"}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </dd>
                </div>
                <div>
                  <dt><Phone size={21} aria-hidden="true" />Telephone</dt>
                  <dd className="contact-phones">
                    {phone && <a href={`tel:${phone.international}`}>{phone.display}</a>}
                    {alternatePhone && <a href={`tel:${alternatePhone.international}`}>{alternatePhone.display}</a>}
                    {!phone && !alternatePhone && "Pending confirmation"}
                  </dd>
                </div>
                <div>
                  <dt><Mail size={21} aria-hidden="true" />Email</dt>
                  <dd>{email ? <a href={`mailto:${email}`}>{email}</a> : "Pending confirmation"}</dd>
                </div>
                {whatsapp && whatsappHref && (
                  <div>
                    <dt><WhatsAppIcon size={21} />WhatsApp</dt>
                    <dd><a href={whatsappHref}>{whatsapp.display}</a></dd>
                  </div>
                )}
                {hours && <div><dt><Clock3 size={21} aria-hidden="true" />Business hours</dt><dd>{hours}</dd></div>}
              </dl>
            </div>
          </Reveal>
          <Reveal direction="right"><EnquiryForm options={enquiryTypes} /></Reveal>
        </div>
      </section>
    </>
  );
}
