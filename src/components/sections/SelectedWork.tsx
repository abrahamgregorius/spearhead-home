import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";

export function SelectedWork() {
  return (
    <section id="work" className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal direction="left">
          <SectionLabel>03 / Selected Work</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
            Built to solve real problems.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            A selection of software and digital systems developed through engineering and
            collaboration.
          </p>
        </Reveal>

        {projects.length > 0 ? (
          <Reveal delay={100} direction="right" className="mt-14 grid gap-8 md:grid-cols-2">
            {projects
              .filter((project) => project.status === "published")
              .map((project) => (
                <article key={project.name} className="border-t border-line pt-6">
                  <div className="aspect-[16/10] bg-surface-muted" />
                  <h3 className="mt-5 text-xl font-medium tracking-[-0.01em]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <p className="mt-3 text-[13px] text-muted">{project.category}</p>
                </article>
              ))}
          </Reveal>
        ) : (
          <Reveal delay={100} direction="right" className="mt-14">
            <div className="border border-line bg-surface-muted/50 p-10 lg:p-14">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Case studies
              </p>
              <p className="mt-4 max-w-lg text-xl font-medium leading-snug tracking-[-0.01em]">
                Selected case studies will be published here once project approvals are
                confirmed.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
