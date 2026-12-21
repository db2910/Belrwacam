import { Photo } from "@/components/ui/photo";
import type { Photo as PhotoData } from "@/data/company";

export function PageBanner({
  title,
  description,
  photo,
  label,
  caption,
  decorative = true,
}: {
  title: string;
  description: string;
  photo: PhotoData;
  label?: string;
  caption?: string;
  decorative?: boolean;
}) {
  return (
    <section className="photo-banner page-banner">
      <Photo photo={photo} sizes="100vw" preload decorative={decorative} caption={caption} />
      <div className="shell banner-content">
        {label && <p className="eyebrow">{label}</p>}
        <h1>{title}</h1>
        <p className="banner-description">{description}</p>
      </div>
    </section>
  );
}
