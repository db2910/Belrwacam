import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import type { Photo as PhotoData } from "@/data/company";

export function PageBanner({
  title,
  description,
  photo,
  label,
  caption,
  decorative = true,
  project = false,
}: {
  title: string;
  description: string;
  photo: PhotoData;
  label?: string;
  caption?: string;
  decorative?: boolean;
  project?: boolean;
}) {
  return (
    <section className={project ? "photo-banner page-banner project-banner" : "photo-banner page-banner"}>
      <Photo photo={photo} sizes="100vw" preload decorative={decorative} caption={caption} />
      <div className="shell banner-content">
        <Reveal className="banner-heading" trigger="load">
          {label && <p className="eyebrow">{label}</p>}
          <h1>{title}</h1>
        </Reveal>
        <Reveal trigger="load" delay={0.08}><p className="banner-description">{description}</p></Reveal>
      </div>
    </section>
  );
}
