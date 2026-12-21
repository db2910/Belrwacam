import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { ProjectFeature } from "@/components/sections/project-feature";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

const description = "Explore the BELRWACAM Ltd construction portfolio.";
export const metadata = pageMetadata("Projects", description, "/projects", company.imagery.projectsBanner);

export default function ProjectsPage() {
  return (
    <>
      <PageBanner title="Projects" description={description} photo={company.imagery.projectsBanner} />
      <section className="section" aria-labelledby="portfolio">
        <div className="shell">
          <div className="section-head">
            <h2 id="portfolio">Project portfolio</h2>
          </div>
          <div className="project-list">
            {projects.map((project) => <ProjectFeature key={project.slug} project={project} />)}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
