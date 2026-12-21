import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { ServiceGrid } from "@/components/sections/service-grid";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

const description = services.status === "provisional"
  ? "Explore the proposed construction service areas for BELRWACAM Ltd."
  : "Explore the construction services offered by BELRWACAM Ltd.";
export const metadata = pageMetadata("Services", description, "/services", company.imagery.servicesBanner);

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Services" description={description} photo={company.imagery.servicesBanner} />
      <section className="section" aria-labelledby="services-heading">
        <div className="shell">
          <div className="section-head">
            <div>
              <h2 id="services-heading">Construction services</h2>
              {services.status === "provisional" && <p>These service categories and descriptions are pending company confirmation.</p>}
            </div>
          </div>
          <ServiceGrid items={services.items} />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
