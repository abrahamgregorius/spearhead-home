"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Scroll-triggered entrance. Uses GSAP ScrollTrigger; content stays
 * visible when JS or animations are unavailable.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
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
        // opacity only (not autoAlpha): content stays in the accessibility
        // tree while visually hidden, so heading order and SR output stay valid
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: delay / 1000, // prop is milliseconds; GSAP expects seconds
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    },
    { scope: ref, dependencies: [delay] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
