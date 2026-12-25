"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

type Direction = "up" | "left" | "right";

const FROM: Record<Direction, { opacity: number; x: number; y: number }> = {
  up: { opacity: 0, x: 0, y: 24 },
  left: { opacity: 0, x: -56, y: 0 },
  right: { opacity: 0, x: 56, y: 0 },
};

/**
 * Scroll-triggered entrance. Content slides in from the given direction
 * (left/right = horizontal slide, up = rise). Uses opacity only, so content
 * stays in the accessibility tree while visually hidden.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      initGsap();
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        el,
        FROM[direction],
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.9,
          delay: delay / 1000, // prop is milliseconds; GSAP expects seconds
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    },
    { scope: ref, dependencies: [delay, direction] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
