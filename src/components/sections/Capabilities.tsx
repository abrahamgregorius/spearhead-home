"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { initGsap, prefersReducedMotion } from "@/lib/gsap";

const capabilities = [
  {
    number: "01",
    name: "Software Engineering",
    description: "We design and develop software systems around business requirements.",
    items: [
      "Custom applications",
      "Web applications",
      "Backend systems",
      "APIs",
      "Database architecture",
    ],
  },
  {
    number: "02",
    name: "AI & Intelligent Systems",
    description:
      "We integrate intelligent capabilities into software products and business operations.",
    items: [
      "AI integrations",
      "AI-powered applications",
      "Retrieval systems",
      "Intelligent workflows",
      "Data-driven functionality",
    ],
  },
  {
    number: "03",
    name: "Automation & Integration",
    description: "We connect systems and automate repetitive business processes.",
    items: [
      "API integrations",
      "Automated workflows",
      "Third-party services",
      "Internal business tools",
      "System connectivity",
    ],
  },
  {
    number: "04",
    name: "Product Development",
    description: "We turn ideas into usable software products and scalable platforms.",
    items: [
      "Product architecture",
      "UX and interface development",
      "MVP engineering",
      "SaaS platforms",
      "Continuous product development",
    ],
  },
];

/** Small abstract node diagram. The active capability highlights a different node path. */
function CapabilityVisual({ active }: { active: number }) {
  const activeClass = "stroke-accent";
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-auto w-full"
      role="img"
      aria-label={`Technical diagram illustrating ${capabilities[active].name}`}
    >
      <g fill="none" strokeWidth="1.5">
        {/* connection lines */}
        <path d="M60 110 L160 40" className="stroke-line" />
        <path d="M60 110 L160 110" className={active === 1 ? activeClass : "stroke-line"} />
        <path d="M60 110 L160 180" className="stroke-line" />
        <path d="M160 40 L260 110" className={active === 0 ? activeClass : "stroke-line"} />
        <path d="M160 110 L260 110" className={active === 3 ? activeClass : "stroke-line"} />
        <path d="M160 180 L260 110" className={active === 2 ? activeClass : "stroke-line"} />
        {/* nodes */}
        <rect x="36" y="94" width="48" height="32" className="fill-surface stroke-line" />
        <rect x="136" y="24" width="48" height="32" className={active === 0 ? "fill-surface stroke-accent" : "fill-surface stroke-line"} />
        <rect x="136" y="94" width="48" height="32" className={active === 1 ? "fill-surface stroke-accent" : "fill-surface stroke-line"} />
        <rect x="136" y="164" width="48" height="32" className={active === 2 ? "fill-surface stroke-accent" : "fill-surface stroke-line"} />
        <rect x="236" y="94" width="48" height="32" className={active === 3 ? "fill-surface stroke-accent" : "fill-surface stroke-line"} />
      </g>
      <g className="fill-muted text-[9px]" style={{ fontSize: 9 }}>
        <text x="42" y="113">REQ</text>
        <text x="146" y="43">SYS</text>
        <text x="144" y="113">API</text>
        <text x="142" y="183">OPS</text>
        <text x="244" y="113">APP</text>
      </g>
    </svg>
  );
}

export function Capabilities() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = panelRef.current;
      if (!el || prefersReducedMotion()) return;
      initGsap();
      gsap.fromTo(
        el,
        { autoAlpha: 0, x: 28 },
        { autoAlpha: 1, x: 0, duration: 0.45, ease: "power2.out" }
      );
    },
    { scope: panelRef, dependencies: [active] }
  );

  return (
    <section id="capabilities" className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal direction="left">
          <SectionLabel>02 / What We Do</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
            From business problems to working technology.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <Reveal delay={60} direction="left">
            <ul>
              {capabilities.map((capability, index) => {
                const isActive = index === active;
                return (
                  <li key={capability.number} className="border-t border-line last:border-b">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      aria-pressed={isActive}
                      className="w-full py-6 text-left"
                    >
                      <span className="flex items-baseline gap-5">
                        <span
                          className={`text-[11px] font-medium uppercase tracking-[0.14em] ${
                            isActive ? "text-ink" : "text-muted"
                          }`}
                        >
                          {capability.number}
                        </span>
                        <span>
                          <span className="block text-lg font-medium tracking-[-0.01em]">
                            {capability.name}
                          </span>
                          <span className="mt-1.5 block max-w-lg text-[15px] leading-relaxed text-muted">
                            {capability.description}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows] duration-300 ${
                          isActive ? "mt-4 grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <span className="overflow-hidden pl-10">
                          <span className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-muted">
                            {capability.items.map((item) => (
                              <span key={item}>{item}</span>
                            ))}
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120} direction="right" className="lg:pt-2">
            <div className="border border-line bg-surface p-6 lg:sticky lg:top-24">
              <div ref={panelRef}>
                <CapabilityVisual active={active} />
              </div>
              <p className="mt-4 border-t border-line pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                {capabilities[active].number} / {capabilities[active].name}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
