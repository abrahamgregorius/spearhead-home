import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

export function Introduction() {
  return (
    <section className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel>01 / Introduction</SectionLabel>
            <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
              We build technology for businesses and ideas worth moving forward.
            </h2>
          </div>
          <div className="lg:pt-10">
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Spearhead is an independent technology company and software studio. We work
              across custom software development and proprietary products, combining
              engineering with a practical understanding of business needs.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
