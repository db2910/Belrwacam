import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { projectHref, type Project } from "@/data/projects";

export function ProjectFeature({ project }: { project: Project }) {
  return (
    <article className="project-feature">
      <Reveal className="project-cover" direction="left">
        <Photo
          photo={project.cover}
          sizes="(min-width: 48rem) 62vw, 100vw"
        />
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
        {project.cover.provenance === "stock" && <p className="photo-context">The photograph shows a warehouse at another site.</p>}
      </Reveal>
    </article>
  );
}
