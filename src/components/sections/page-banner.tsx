import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import type { Photo as PhotoData } from "@/data/company";
import { breadcrumbStructuredData } from "@/lib/structured-data";

export function PageBanner({
  title,
  path,
  description,
  photo,
  parent,
  photoContext,
}: {
  title: string;
  path: string;
  description: string;
  photo: PhotoData;
  parent?: { label: string; href: string };
  photoContext?: string;
}) {
  const crumbs = [
    { label: "Home", href: "/" },
    ...(parent ? [parent] : []),
    { label: title, href: path },
  ];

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
              {crumbs.map(({ label, href }, index) => (
                <li key={href}>
                  {index > 0 && <ChevronRight aria-hidden="true" size={14} />}
                  {href === path ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          {photoContext && <p className="photo-context">{photoContext}</p>}
        </div>
      </div>
      <JsonLd data={breadcrumbStructuredData(crumbs)} />
    </>
  );
}
