import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal direction="left">
          <SectionLabel>07 / About</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
            Independent by nature. Engineering-led by design.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Spearhead is built around a simple idea: technology should create meaningful
            progress. We combine software engineering, practical problem-solving, and
            product thinking to build solutions that work in the real world.
          </p>
        </Reveal>

        <Reveal delay={100} direction="right">
          <dl className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Category
              </dt>
              <dd className="mt-2 text-[15px]">Technology Company &amp; Software Studio</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Business model
              </dt>
              <dd className="mt-2 text-[15px]">
                Studio services and independent products
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Focus
              </dt>
              <dd className="mt-2 text-[15px]">
                Custom software, AI integration, automation, and digital products
              </dd>
            </div>
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
