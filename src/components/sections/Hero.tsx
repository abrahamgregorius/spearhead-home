"use client";

import { useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SceneFallback } from "@/components/three/SceneFallback";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

/** Three.js is heavy: load it lazily and only render it client-side. */
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

function canRenderScene(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Client-only environment snapshot; server and first render assume "no". */
const noopSubscribe = () => () => {};

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const showScene = useSyncExternalStore(
    noopSubscribe,
    canRenderScene,
    () => false
  );

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      initGsap();

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-eyebrow]", { autoAlpha: 0, y: 16, duration: 0.6 })
        .from("[data-hero-headline]", { autoAlpha: 0, y: 32, duration: 0.8 }, "-=0.35")
        .from("[data-hero-description]", { autoAlpha: 0, y: 24, duration: 0.7 }, "-=0.45")
        .from("[data-hero-ctas] > *", { autoAlpha: 0, y: 16, duration: 0.5, stagger: 0.08 }, "-=0.4")
        .from("[data-hero-visual]", { autoAlpha: 0, y: 40, duration: 0.9 }, "-=0.3");

      // Scroll parallax: copy lifts and fades while the visual drifts slower
      // than the page, giving the hero depth as it leaves the viewport.
      gsap.to("[data-hero-copy]", {
        yPercent: -12,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom 25%",
          scrub: 0.4,
        },
      });
      gsap.fromTo(
        "[data-hero-visual]",
        { yPercent: 7 },
        {
          yPercent: -7,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="top" className="pb-20 pt-14 md:pb-24 md:pt-20 lg:pb-28 lg:pt-28">
      <Container>
        <div data-hero-copy>
          <p data-hero-eyebrow className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            Technology Company &amp; Software Studio
          </p>
          <h1
            data-hero-headline
            className="mt-6 max-w-4xl text-[42px] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[76px]"
          >
            Technology that moves business forward.
          </h1>
          <p data-hero-description className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            We design, build, and develop software products and intelligent systems for a
            world that never stands still.
          </p>
          <div data-hero-ctas className="mt-10 flex flex-wrap gap-4">
            <Button href="#work">Explore our work</Button>
            <Button href="#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>

        <div data-hero-visual className="mt-16 lg:mt-24">
          <div className="grid border border-line bg-surface md:grid-cols-2">
            <div className="p-8 md:p-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                01 / Studio
              </p>
              <p className="mt-4 text-xl font-medium tracking-[-0.01em]">
                Software built for businesses.
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Tailor-made software, engineering, and integrations.
              </p>
            </div>
            <div className="border-t border-line p-8 md:border-l md:border-t-0 md:p-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                02 / Products
              </p>
              <p className="mt-4 text-xl font-medium tracking-[-0.01em]">
                Products built of our own.
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Independent platforms and intelligent digital tools.
              </p>
            </div>
          </div>

          {showScene ? (
            <div aria-hidden className="mt-8 h-[420px] border border-line bg-surface">
              <HeroScene />
            </div>
          ) : (
            <div className="mt-8">
              <SceneFallback />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
