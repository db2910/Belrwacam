import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { projectHref, type Project } from "@/data/projects";

export function ProjectFeature({ project }: { project: Project }) {
  return (
    <article className="project-feature">
      <div className="project-cover">
        <Photo
          photo={project.cover}
          sizes="(min-width: 48rem) 60vw, 100vw"
          caption={project.coverIsIllustrative ? "Illustrative photo" : undefined}
        />
      </div>
      <div className="project-summary">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <dl className="project-meta">
          <div><dt>Client</dt><dd>{project.client}</dd></div>
          {project.category && <div><dt>Category</dt><dd>{project.category}</dd></div>}
          {project.location && <div><dt>Location</dt><dd>{project.location}</dd></div>}
          {project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}
        </dl>
        <ActionLink href={projectHref(project)} variant="text">View project details</ActionLink>
      </div>
    </article>
  );
}
