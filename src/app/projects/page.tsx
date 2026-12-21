import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { ProjectFeature } from "@/components/sections/project-feature";
import { Reveal } from "@/components/ui/reveal";
import { company } from "@/data/company";
import { projects } from "@/data/projects";
import { primarySeo } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";

const description = "Explore the BELRWACAM Ltd construction portfolio.";
export const metadata = pageMetadata(primarySeo.projects, "/projects");

export default function ProjectsPage() {
  return (
    <>
      <PageBanner title="Projects" path="/projects" description={description} photo={company.imagery.projectsBanner} />
      <section className="section" aria-labelledby="portfolio">
        <div className="shell">
          <Reveal className="section-head">
            <h2 id="portfolio">{projects.length === 1 ? "Featured project" : "Project portfolio"}</h2>
          </Reveal>
          <div className="project-list">
            {projects.map((project) => <ProjectFeature key={project.slug} project={project} />)}
          </div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
