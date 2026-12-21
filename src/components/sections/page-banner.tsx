import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import type { Photo as PhotoData } from "@/data/company";

export function PageBanner({
  title,
  description,
  photo,
  parent,
  photoContext,
}: {
  title: string;
  description: string;
  photo: PhotoData;
  parent?: { label: string; href: string };
  photoContext?: string;
}) {
  return (
    <>
      <section className={`photo-banner page-banner${parent ? " project-banner" : ""}`}>
        <Photo photo={photo} sizes="100vw" preload decorative />
        <div className="shell banner-content">
          <Reveal className="banner-heading" trigger="load">
            <h1>{title}</h1>
          </Reveal>
          <Reveal trigger="load" delay={0.08}><p className="banner-description">{description}</p></Reveal>
        </div>
      </section>
      <div className="breadcrumb-bar">
        <div className="shell breadcrumb-inner">
          <nav aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              {parent && <li><ChevronRight aria-hidden="true" size={14} /><Link href={parent.href}>{parent.label}</Link></li>}
              <li><ChevronRight aria-hidden="true" size={14} /><span aria-current="page">{title}</span></li>
            </ol>
          </nav>
          {photoContext && <p className="photo-context">{photoContext}</p>}
        </div>
      </div>
    </>
  );
}
