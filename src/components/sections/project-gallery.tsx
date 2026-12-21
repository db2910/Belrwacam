"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { GalleryPhoto } from "@/data/projects";
import { Photo } from "@/components/ui/photo";

export function ProjectGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const activePhoto = photos[index];

  function openGallery(event: MouseEvent<HTMLButtonElement>, pictureIndex: number) {
    opener.current = event.currentTarget;
    setIndex(pictureIndex);
    setIsOpen(true);
    dialog.current?.showModal();
    closeButton.current?.focus();
  }

  function move(offset: number) {
    setIndex((current) => (current + offset + photos.length) % photos.length);
  }

  function handleArrowKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (photos.length > 1) move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <ul className="gallery-grid">
        {photos.map((photo, pictureIndex) => (
          <li key={photo.src} className={pictureIndex === 0 ? "gallery-item gallery-featured" : "gallery-item"}>
            <div className="gallery-visual">
              <Photo photo={photo} sizes={pictureIndex === 0 ? "(min-width: 80rem) 1200px, 92vw" : "(min-width: 64rem) 33vw, (min-width: 36rem) 50vw, 100vw"} />
              <button className="gallery-thumb" type="button" aria-label={`View image ${pictureIndex + 1}: ${photo.alt}`} onClick={(event) => openGallery(event, pictureIndex)}>
                <span className="gallery-expand"><Maximize2 size={18} aria-hidden="true" /></span>
              </button>
            </div>
            {photo.caption && <p className="gallery-caption">{photo.caption}</p>}
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-labelledby="lightbox-title"
        onClose={() => {
          setIsOpen(false);
          opener.current?.focus();
        }}
        onKeyDown={handleArrowKeys}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="lightbox-inner">
          <div className="lightbox-bar">
            <h3 id="lightbox-title">Warehouse gallery</h3>
            <button ref={closeButton} type="button" className="lightbox-button" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" size={22} />
            </button>
          </div>
          <figure className="lightbox-image" key={activePhoto.src}>
            {isOpen && <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="(min-width: 90rem) 1350px, 96vw" />}
          </figure>
          <div className="lightbox-bar lightbox-controls">
            {photos.length > 1 && (
              <button type="button" className="lightbox-button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft aria-hidden="true" size={21} /></button>
            )}
            <p role="status">{index + 1} of {photos.length}{activePhoto.caption && <span>{activePhoto.caption}</span>}</p>
            {photos.length > 1 && (
              <button type="button" className="lightbox-button" aria-label="Next image" onClick={() => move(1)}><ArrowRight aria-hidden="true" size={21} /></button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
