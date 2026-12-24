import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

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
  return (
    <section className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal>
          <SectionLabel>04 / Our Approach</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
            From the first idea to the final deployment.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
            {stages.map((stage) => (
              <li key={stage.number} className="border-t border-line pt-6">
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
        </Reveal>
      </Container>
    </section>
  );
}
