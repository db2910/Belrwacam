import Image from "next/image";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { projectHref, type Project } from "@/data/projects";

export function ProjectFeature({ project }: { project: Project }) {
  const { clientLogo } = project;

  return (
    <article className="project-feature">
      <Reveal className={clientLogo ? "project-cover project-cover-logo" : "project-cover"} direction="left">
        {clientLogo ? (
          <div className="project-feature-logo">
            <Image src={clientLogo.src} alt={clientLogo.alt} fill sizes="(min-width: 48rem) 288px, 46vw" />
          </div>
        ) : (
          <Photo photo={project.cover} sizes="(min-width: 48rem) 62vw, 100vw" />
        )}
      </Reveal>
      <Reveal className="project-summary" direction="right">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <dl className="project-meta">
          <div><dt>Client</dt><dd>{project.client}</dd></div>
          {project.location && <div><dt>Location</dt><dd>{project.location}</dd></div>}
          {project.category && <div><dt>Category</dt><dd>{project.category}</dd></div>}
          {project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}
        </dl>
        <ActionLink href={projectHref(project)}>View project details</ActionLink>
        {!clientLogo && project.cover.provenance === "stock" && <p className="photo-context">The photograph shows a warehouse at another site.</p>}
      </Reveal>
    </article>
  );
}
