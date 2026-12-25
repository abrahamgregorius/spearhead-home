"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Scroll parallax: the wrapped content drifts vertically at a different
 * speed than the page while scrolling through the viewport. `speed` is the
 * travel in percent of the element height (positive = starts lower, drifts
 * up; negative = starts higher, drifts down). Transform-only, no layout shift.
 */
export function Parallax({
  children,
  className = "",
  speed = 6,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      initGsap();

      gsap.fromTo(
        el,
        { yPercent: speed },
        {
          yPercent: -speed,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
