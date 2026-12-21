import Image from "next/image";
import type { Photo as PhotoData } from "@/data/company";

export function Photo({
  photo,
  sizes,
  caption,
  preload = false,
  decorative = false,
}: {
  photo: PhotoData;
  sizes: string;
  caption?: string;
  preload?: boolean;
  decorative?: boolean;
}) {
  return (
    <figure className="photo">
      <Image
        src={photo.src}
        alt={decorative ? "" : photo.alt}
        sizes={sizes}
        fill
        preload={preload}
        style={{ objectPosition: photo.position }}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
