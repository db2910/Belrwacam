"use client";

import { LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

const loadFeatures = () => import("./motion-features").then(module => module.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures} strict>{children}</LazyMotion>;
}

export function Reveal({
  as = "div",
  className,
  children,
  direction = "up",
  delay = 0,
  trigger = "viewport",
}: {
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  trigger?: "viewport" | "load";
}) {
  const reducedMotion = useReducedMotion();
  const Element = as === "li" ? m.li : m.div;
  const offset = {
    up: { y: [14, 0] },
    left: { x: [-15, 0] },
    right: { x: [15, 0] },
  }[direction];
  const animation = {
    ...offset,
    opacity: [trigger === "load" ? 0.92 : 0.82, 1],
    transition: { duration: 0.48, delay, ease: "easeOut" as const },
  };
  const entrance = reducedMotion ? { opacity: 1, x: 0, y: 0 } : animation;

  return (
    <Element
      className={className}
      initial={false}
      animate={trigger === "load" ? entrance : undefined}
      whileInView={!reducedMotion && trigger === "viewport" ? animation : undefined}
      viewport={{ once: true, amount: "some" }}
    >
      {children}
    </Element>
  );
}
