"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { gsap, initGsap, prefersReducedMotion } from "@/lib/gsap";

const stages = [
  {
    number: "01",
    name: "Discover",
    description: "Understand the business, its problems, and its requirements.",
  },
  {
    number: "02",
    name: "Design",
    description:
      "Define the solution, architecture, user experience, and technical direction.",
  },
  {
    number: "03",
    name: "Build",
    description: "Develop, integrate, and test the software.",
  },
  {
    number: "04",
    name: "Deliver",
    description: "Deploy, monitor, improve, and maintain the solution.",
  },
];

export function Approach() {
  const ref = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      initGsap();

      const line = root.querySelector("[data-process-line]");
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 70%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      }

      root.querySelectorAll("[data-stage]").forEach((stage) => {
        const name = stage.querySelector("h3");
        if (!name) return;
        // Slide each stage in from the left; the stage name brightens from
        // muted to ink. Color starts AA-compliant so text is never illegible.
        const tl = gsap.timeline({
          scrollTrigger: { trigger: stage, start: "top 80%", once: true },
        });
        tl.fromTo(stage, { x: -32 }, { x: 0, duration: 0.6, ease: "power2.out" }).fromTo(
          name,
          { color: "#7c8272" },
          { color: "#f1f3e8", duration: 0.6, ease: "power2.out" },
          0
        );
      });
    },
    { scope: ref }
  );

  return (
    <section className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal direction="left">
          <SectionLabel>06 / Our Approach</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
            From the first idea to the final deployment.
          </h2>
        </Reveal>

        <div ref={ref}>
          <div aria-hidden className="relative mt-14 hidden h-px bg-line md:block">
            <div
              data-process-line
              className="absolute inset-y-0 left-0 w-full origin-left bg-ink"
            />
          </div>

          <ol className="mt-10 grid gap-10 md:mt-12 md:grid-cols-4 md:gap-8">
            {stages.map((stage) => (
              <li key={stage.number} data-stage className="border-t border-line pt-6 md:border-t-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  {stage.number}
                </p>
                <h3 className="mt-3 text-lg font-medium tracking-[-0.01em]">
                  {stage.name}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
