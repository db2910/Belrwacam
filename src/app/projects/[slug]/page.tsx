import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { JsonLd } from "@/components/ui/json-ld";
import { Reveal } from "@/components/ui/reveal";
import { projectHref, projects } from "@/data/projects";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { projectStructuredData } from "@/lib/structured-data";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const seo = project.seo ?? { title: `${project.title} | BELRWACAM Ltd`, description: project.description };
  return pageMetadata(seo, projectHref(project), project.indexable !== false);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const path = projectHref(project);
  const relatedServices = services.items.filter(service => project.relatedServices?.includes(service.id));

  const facts = [
    ["Client", project.client],
    ["Contractor", project.contractor],
    ["Location", project.location],
    ["Category", project.category],
    ["Project type", project.type],
    ["Status", project.status],
  ].filter(([, value]) => Boolean(value));

  return (
    <>
      <JsonLd data={projectStructuredData(project, path)} />
      <PageBanner
        title={project.title}
        path={path}
        description={project.location ?? project.description}
        photo={project.cover}
        parent={{ label: "Projects", href: "/projects" }}
        photoContext={project.cover.provenance === "stock" ? "This photograph shows a warehouse at another site." : undefined}
      />

      <section className="section" aria-labelledby="project-overview">
        <div className="shell">
          <Link href="/projects" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> Back to Projects</Link>
          <div className="case-layout">
            <Reveal className="prose-content" direction="left">
              <h2 id="project-overview">Project overview</h2>
              {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
            <Reveal direction="right">
              <aside className="panel project-facts" aria-labelledby="project-details">
                <div className="project-facts-heading">
                  <h2 id="project-details">Project details</h2>
                  {project.clientLogo && (
                    <span className="project-client-logo">
                      <Image src={project.clientLogo.src} alt={project.clientLogo.alt} fill sizes="64px" />
                    </span>
                  )}
                </div>
                <dl className="project-meta">
                  {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl>
              </aside>
            </Reveal>
          </div>
          {relatedServices.length > 0 && (
            <nav className="related-services" aria-label="Related service areas">
              {relatedServices.map(service => (
                <Link className="text-link" key={service.id} href={`/services#${service.id}`}>{service.name}</Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      {project.scope.length > 0 && (
        <section className="section section-soft" aria-labelledby="project-scope">
          <div className="shell">
            <Reveal className="section-head"><h2 id="project-scope">Scope of work</h2></Reveal>
            <div className="scope-grid">
              {project.scope.map(({ title, activities }, index) => (
                <Reveal className="panel scope-panel" key={title} delay={index * 0.07}>
                  <h3>{title}</h3>
                  <ul>{activities.map(activity => <li key={activity}><Check aria-hidden="true" size={17} />{activity}</li>)}</ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.gallery.length > 0 && (
        <section className="section" aria-labelledby="gallery">
          <div className="shell">
            <Reveal className="section-head">
              <div>
                <h2 id="gallery">Warehouse gallery</h2>
                {project.gallery.some(photo => photo.provenance === "stock") && <p>These photographs show warehouse structures and interiors at other sites.</p>}
              </div>
            </Reveal>
            <ProjectGallery photos={project.gallery} />
          </div>
        </section>
      )}
      <ContactCta />
    </>
  );
}
