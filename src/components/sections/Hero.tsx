import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section id="top" className="pb-20 pt-14 md:pb-24 md:pt-20 lg:pb-28 lg:pt-28">
      <Container>
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            Technology Company &amp; Software Studio
          </p>
          <h1 className="mt-6 max-w-4xl text-[42px] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[76px]">
            Technology that moves business forward.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            We design, build, and develop software products and intelligent systems for a
            world that never stands still.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#work">Explore our work</Button>
            <Button href="#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-16 lg:mt-24">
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
        </Reveal>
      </Container>
    </section>
  );
}
