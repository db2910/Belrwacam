import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageBanner } from "@/components/sections/page-banner";
import { company, officeLocation } from "@/data/company";
import { pageMetadata } from "@/lib/metadata";

const description = "Find office and contact information for BELRWACAM Ltd in Kicukiro, Kigali.";
export const metadata = pageMetadata("Contact Us", description, "/contact", company.imagery.contactBanner);

export default function ContactPage() {
  const { email, phone, whatsapp, hours } = company.contact;
  const { mapUrl, street } = company.location;

  return (
    <>
      <PageBanner title="Contact Us" description="Contact BELRWACAM Ltd about your construction project." photo={company.imagery.contactBanner} />
      <section className="section">
        <div className="shell contact-layout">
          <div className="panel office-card">
            <MapPin size={25} aria-hidden="true" />
            <h2>Our office</h2>
            <address><strong>{company.name}</strong>{street && <span>{street}</span>}<span>{officeLocation}</span></address>
            {mapUrl && <a className="text-link" href={mapUrl}>View on Google Maps <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {hours && <p className="office-hours"><Clock3 size={18} aria-hidden="true" />{hours}</p>}
          </div>
          <div className="contact-details">
            <h2>Contact details</h2>
            <dl>
              <div>
                <dt><Phone size={21} aria-hidden="true" />Telephone</dt>
                <dd>{phone ? <a href={`tel:${phone.international}`}>{phone.display}</a> : "Pending confirmation"}</dd>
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
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
