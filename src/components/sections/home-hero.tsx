"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ActionLink } from "@/components/ui/action-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import type { HeroSlide } from "@/data/company";

const rotationInterval = 8000;

export function HomeHero({
  slides,
  quoteHref,
  operatingRegion,
}: {
  slides: readonly [HeroSlide, ...HeroSlide[]];
  quoteHref: string;
  operatingRegion: string;
}) {
  const visibleSlides = slides.slice(0, 3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const inView = useInView(hero, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const count = visibleSlides.length;
  const slide = visibleSlides[index];
  const autoplay = count > 1 && !reducedMotion && !paused;

  useEffect(() => {
    if (!autoplay || hovered || !inView) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % count);
    }, rotationInterval);
    return () => window.clearInterval(timer);
  }, [autoplay, count, hovered, inView]);

  function navigate(next: number) {
    setPaused(true);
    setIndex((next + count) % count);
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
        {visibleSlides.map(({ photo, title }, position) => (
          <div className="hero-image" data-current={position === index} key={title}>
            <Photo photo={photo} sizes="100vw" preload={position === 0} decorative />
          </div>
        ))}
      </div>
      <div className="shell banner-content">
        <div className="hero-copy" aria-live={paused ? "polite" : "off"} aria-atomic="true">
          <Reveal className="hero-heading" trigger="load" key={slide.title}>
            <p className="eyebrow">Construction in {operatingRegion}</p>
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
