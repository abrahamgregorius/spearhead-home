"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { initGsap, prefersReducedMotion } from "@/lib/gsap";

const components = [
  {
    id: "architecture",
    label: "Architecture",
    detail: "System design and technical direction that the rest of the build follows.",
  },
  {
    id: "frontend",
    label: "Frontend",
    detail: "The interfaces people use, built for clarity and speed.",
  },
  {
    id: "backend",
    label: "Backend",
    detail: "The logic, services, and data handling behind the interfaces.",
  },
  {
    id: "integrations",
    label: "Integrations",
    detail: "Connections to third-party services and existing business systems.",
  },
  {
    id: "data",
    label: "Data",
    detail: "Storage and data structures that keep information reliable.",
  },
] as const;

type ComponentId = (typeof components)[number]["id"];

/**
 * Interactive software-system composition: requirements in, working software
 * out. Components are selectable on click or keyboard, not hover-only.
 */
export function ArchitectureVisual() {
  const [active, setActive] = useState<ComponentId | null>(null);
  const detailRef = useRef<HTMLParagraphElement | null>(null);

  const activeComponent = components.find((c) => c.id === active);

  useGSAP(
    () => {
      const el = detailRef.current;
      if (!el || !activeComponent || prefersReducedMotion()) return;
      initGsap();
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
    },
    { scope: detailRef, dependencies: [active] }
  );

  const chipClass = (id: ComponentId) =>
    `rounded-sm border px-4 py-2 text-[13px] transition-colors duration-200 ${
      active === id
        ? "border-ink bg-ink text-bg"
        : "border-line bg-surface hover:border-ink"
    }`;

  return (
    <div className="border border-line bg-surface p-6 md:p-8">
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        Input / Business requirements
      </p>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="System components">
        {components.map((component) => (
          <button
            key={component.id}
            type="button"
            onClick={() => setActive(active === component.id ? null : component.id)}
            aria-pressed={active === component.id}
            className={chipClass(component.id)}
          >
            {component.label}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="mt-5 min-h-[3.5rem] border-t border-line pt-4"
      >
        {activeComponent ? (
          <p ref={detailRef} className="text-[15px] leading-relaxed text-muted">
            <span className="font-medium text-ink">{activeComponent.label}.</span>{" "}
            {activeComponent.detail}
          </p>
        ) : (
          <p className="text-[15px] leading-relaxed text-muted">
            Select a component to see how it fits into the system.
          </p>
        )}
      </div>

      <p className="mt-5 border-t border-line pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        Output / Working software
      </p>
    </div>
  );
}
