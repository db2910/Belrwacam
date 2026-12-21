import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { AnalyticsPreferences } from "@/components/layout/analytics-preferences";
import { Brand } from "@/components/ui/brand";
import { BrandName } from "@/components/ui/brand-name";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { company, navigation, officeLocation, whatsappHref } from "@/data/company";
import { projectHref, projects } from "@/data/projects";
import { isIndexableDeployment } from "@/lib/deployment";

export function Footer() {
  const { email, phone, alternatePhone } = company.contact;
  const analyticsId = isIndexableDeployment() ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() : undefined;

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-columns">
          <div className="footer-about">
            <Brand />
            <div className="footer-name">
              <BrandName brand={company.brand} labelId="footer-name-label" />
            </div>
            <p>{company.description}</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>{navigation.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <address>
              <span><MapPin size={17} aria-hidden="true" />{officeLocation}</span>
              {phone && <a href={`tel:${phone.international}`}><Phone size={17} aria-hidden="true" />{phone.display}</a>}
              {alternatePhone && <a href={`tel:${alternatePhone.international}`}><Phone size={17} aria-hidden="true" />{alternatePhone.display}</a>}
              {email && <a href={`mailto:${email}`}><Mail size={17} aria-hidden="true" />{email}</a>}
              {whatsappHref && <a href={whatsappHref}><WhatsAppIcon size={17} />WhatsApp</a>}
            </address>
            <Link className="footer-contact" href="/contact">Contact the office <ArrowUpRight size={15} aria-hidden="true" /></Link>
            {company.socialLinks.length > 0 && (
              <ul aria-label="Social media">
                {company.socialLinks.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
              </ul>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} {company.name}. All rights reserved.</small>
          {analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId) && (
            <AnalyticsPreferences
              id={analyticsId}
              origin={new URL(company.siteUrl).origin}
              trackedPaths={[...navigation.map(({ href }) => href), ...projects.map(projectHref)]}
            />
          )}
        </div>
      </div>
    </footer>
  );
}
