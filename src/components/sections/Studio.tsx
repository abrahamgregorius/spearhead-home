import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const capabilities = [
  {
    name: "Custom Software",
    description:
      "Software designed around specific business workflows and operational requirements.",
  },
  {
    name: "Web Applications",
    description:
      "Frontend and full-stack web applications built for clarity, speed, and reliability.",
  },
  {
    name: "Backend & API Engineering",
    description:
      "Reliable backend systems, APIs, and integrations that connect products and platforms.",
  },
  {
    name: "AI Integration",
    description:
      "Practical AI capabilities integrated into existing applications and business processes.",
  },
  {
    name: "Business Automation",
    description:
      "Automated workflows that reduce repetitive work and improve operational efficiency.",
  },
  {
    name: "System Architecture & Deployment",
    description:
      "System design, infrastructure, and deployment for software that must keep running.",
  },
];

export function Studio() {
  return (
    <section id="studio" className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal>
          <SectionLabel>02 / Studio</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
            Software engineered around your business.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            We work with businesses to design, develop, and deliver software that fits
            their operations, requirements, and goals.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
            {capabilities.map((capability) => (
              <li key={capability.name} className="border-t border-line py-6">
                <h3 className="text-lg font-medium tracking-[-0.01em]">
                  {capability.name}
                </h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">
                  {capability.description}
                </p>
              </li>
            ))}
          </ul>

          <Link
            href="#contact"
            className="mt-10 inline-flex items-center gap-2 text-[15px] font-medium transition-colors duration-200 hover:text-muted"
          >
            Discuss a project
            <ArrowRight size={16} aria-hidden />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
