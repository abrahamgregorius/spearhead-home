import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";
import { ArchitectureVisual } from "@/components/sections/ArchitectureVisual";

const capabilities = [
  "Custom software development",
  "Web application development",
  "Backend and API engineering",
  "AI integration",
  "Business automation",
  "System architecture and deployment",
];

export function Studio() {
  return (
    <section id="studio" className="py-18 md:py-24 lg:py-30">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left">
            <SectionLabel>04 / Studio</SectionLabel>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
              Software engineered around your business.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              We work with businesses to design, develop, and deliver software that fits
              their operations, requirements, and goals.
            </p>
            <ul className="mt-8 space-y-2.5">
              {capabilities.map((capability) => (
                <li key={capability} className="flex items-center gap-3 text-[15px]">
                  <span aria-hidden className="h-px w-5 bg-line" />
                  {capability}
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

          <Reveal delay={100} direction="right" className="lg:pt-14">
            <Parallax speed={4}>
              <ArchitectureVisual />
            </Parallax>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
