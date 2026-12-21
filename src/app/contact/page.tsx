import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { PageBanner } from "@/components/sections/page-banner";
import { Reveal } from "@/components/ui/reveal";
import { company, enquiryTypes, officeLocation } from "@/data/company";
import { pageMetadata } from "@/lib/metadata";

const description = "Find office and contact information for BELRWACAM Ltd in Kicukiro, Kigali.";
export const metadata = pageMetadata("Contact Us", description, "/contact", company.imagery.contactBanner);

export default function ContactPage() {
  const { email, phone, alternatePhone, whatsapp, hours } = company.contact;
  const { district, mapUrl, street } = company.location;
  const locationLink = mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeLocation)}`;

  return (
    <>
      <PageBanner title="Contact Us" description="Talk to BELRWACAM Ltd about the site, scope and timing of your construction project." photo={company.imagery.contactBanner} />
      <section className="section section-soft">
        <div className="shell contact-layout">
          <Reveal className="contact-information" direction="left">
            <div className="contact-details">
              <h2>Contact details</h2>
              <dl>
                <div>
                  <dt><MapPin size={21} aria-hidden="true" />Office location</dt>
                  <dd>
                    <address><strong>{company.name}</strong>{street && <span>{street}</span>}<span>{officeLocation}</span></address>
                    <a className="text-link" href={locationLink}>
                      {mapUrl ? "View office on Google Maps" : `View ${district} on Google Maps`}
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
                {whatsapp && (
                  <div>
                    <dt><MessageCircle size={21} aria-hidden="true" />WhatsApp</dt>
                    <dd><a href={`https://wa.me/${whatsapp.international.slice(1)}`}>{whatsapp.display}</a></dd>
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
