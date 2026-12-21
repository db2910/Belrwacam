"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import type { company, HeroSlide } from "@/data/company";

const rotationInterval = 8000;

export function HomeHero({
  brand,
  slides,
  quoteHref,
  operatingRegion,
}: {
  brand: Pick<typeof company.brand, "wordmark" | "nameParts">;
  slides: readonly [HeroSlide, ...HeroSlide[]];
  quoteHref: string;
  operatingRegion: string;
}) {
  const visibleSlides = slides.slice(0, 3);
  const [index, setIndex] = useState(0);
  const [requestedImages, setRequestedImages] = useState([0]);
  const [visibleImage, setVisibleImage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const selectedImage = useRef(0);
  const loadedImages = useRef(new Set([0]));
  const inView = useInView(hero, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const count = visibleSlides.length;
  const slide = visibleSlides[index];
  const autoplay = count > 1 && !reducedMotion && !paused;

  const selectSlide = useCallback((next: number) => {
    selectedImage.current = next;
    setIndex(next);
    setRequestedImages(current => current.includes(next) ? current : [...current, next]);
    if (loadedImages.current.has(next)) setVisibleImage(next);
  }, []);

  useEffect(() => {
    if (!autoplay || hovered || !inView) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) selectSlide((index + 1) % count);
    }, rotationInterval);
    return () => window.clearInterval(timer);
  }, [autoplay, count, hovered, index, inView, selectSlide]);

  function navigate(next: number) {
    setPaused(true);
    selectSlide((next + count) % count);
  }

  return (
    <section
      ref={hero}
      className="photo-banner home-hero"
      aria-label={`Construction in ${operatingRegion}`}
      aria-roledescription={count > 1 ? "carousel" : undefined}
      onFocusCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget) && !event.target.closest(".hero-pause")) setPaused(true);
      }}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="hero-images" aria-hidden="true">
        {visibleSlides.map(({ photo, title }, position) => requestedImages.includes(position) && (
          <div className="hero-image" data-current={position === visibleImage} key={title}>
            <Photo
              photo={photo}
              sizes="100vw"
              preload={position === 0}
              decorative
              onLoad={() => {
                loadedImages.current.add(position);
                if (selectedImage.current === position) setVisibleImage(position);
              }}
            />
          </div>
        ))}
      </div>
      <div className="shell banner-content">
        <Reveal className="hero-name" trigger="load">
          <p className="eyebrow" id="hero-name-label">{brand.wordmark} stands for</p>
          <ul className="hero-name-parts" aria-labelledby="hero-name-label" role="list">
            {brand.nameParts.map(({ letters, country, lang }) => (
              <li key={letters}>
                <span className="hero-name-letters" aria-hidden="true">{letters}</span>
                <span className="hero-name-country" lang={lang}>{country}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="hero-copy" aria-live={paused ? "polite" : "off"} aria-atomic="true">
          <Reveal className="hero-heading" trigger="load" key={slide.title}>
            <h1>{slide.title}</h1>
          </Reveal>
          <Reveal trigger="load" delay={0.08} key={slide.description}>
            <p className="banner-description">{slide.description}</p>
          </Reveal>
        </div>
        <Reveal className="actions" trigger="load" delay={0.16}>
          <ActionLink href={quoteHref}>Request a Quote</ActionLink>
          <ActionLink href="/projects" variant="outline">View Our Work</ActionLink>
        </Reveal>
      </div>
      {count > 1 && (
        <div className="shell hero-control-shell">
          <div className="hero-controls" role="group" aria-label="Slideshow controls">
            <button type="button" aria-label="Previous slide" onClick={() => navigate(index - 1)}><ArrowLeft aria-hidden="true" size={19} /></button>
            <span className="hero-position" aria-label={`Slide ${index + 1} of ${count}`}>{index + 1} / {count}</span>
            <button type="button" aria-label="Next slide" onClick={() => navigate(index + 1)}><ArrowRight aria-hidden="true" size={19} /></button>
            <button className="hero-pause" type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
              {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
              <span>{paused ? "Play" : "Pause"}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
