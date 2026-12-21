import type { Metadata } from "next";
import { ArrowLeft, ImageIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageBanner } from "@/components/sections/page-banner";
import { Photo } from "@/components/ui/photo";
import { projectHref, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return pageMetadata(project.title, project.description, projectHref(project), project.coverIsIllustrative ? undefined : project.cover);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageBanner
        title={project.title}
        description={project.client}
        photo={project.cover}
        label="Project case study"
        caption={project.coverIsIllustrative ? "Illustrative photo" : undefined}
        decorative={false}
      />

      <section className="section">
        <div className="shell">
          <Link href="/projects" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> Back to Projects</Link>
          <div className="case-layout">
            <div className="prose-content">
              <h2>Project overview</h2>
              {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <h2>Scope of work</h2>
              {project.scope.length ? (
                <ul>{project.scope.map((item) => <li key={item}>{item}</li>)}</ul>
              ) : <p>The scope of work is pending approval for publication.</p>}
            </div>
            <aside className="panel project-facts" aria-label="Project information">
              <h2>Project information</h2>
              <dl className="project-meta">
                <div><dt>Client</dt><dd>{project.client}</dd></div>
                {project.category && <div><dt>Category</dt><dd>{project.category}</dd></div>}
                {project.location && <div><dt>Location</dt><dd>{project.location}</dd></div>}
                {project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="gallery">
        <div className="shell">
          <div className="section-head"><h2 id="gallery">Project gallery</h2></div>
          {project.gallery.length > 0 ? (
            <ul className="gallery-grid">
              {project.gallery.map((photo) => <li key={photo.src}><Photo photo={photo} caption={photo.caption} sizes="(min-width: 64rem) 33vw, (min-width: 36rem) 50vw, 100vw" /></li>)}
            </ul>
          ) : (
            <div className="gallery-placeholder">
              <ImageIcon size={27} aria-hidden="true" />
              <p>Project photographs are pending approval.</p>
            </div>
          )}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
