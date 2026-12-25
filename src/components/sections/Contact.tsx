import { contact } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="py-18 md:py-24 lg:py-40">
      <Container>
        <Reveal>
          <div className="border border-line bg-surface p-8 md:p-14 lg:p-20">
            <h2 className="max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
              Have something worth building?
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Tell us about your idea, project, or business challenge. Let&rsquo;s explore
              what we can build together.
            </p>

            {contact.email ? (
              <a
                href={`mailto:${contact.email}`}
                className="mt-10 inline-flex h-12 items-center justify-center rounded-md bg-accent px-7 text-[15px] font-medium text-[#141708] transition-[filter] duration-200 hover:brightness-90"
              >
                Start a conversation
              </a>
            ) : (
              <div className="mt-10">
                <span
                  aria-disabled="true"
                  className="inline-flex h-12 cursor-not-allowed items-center justify-center rounded-md bg-accent px-7 text-[15px] font-medium text-[#141708] opacity-80"
                >
                  Start a conversation
                </span>
                <p className="mt-4 text-[13px] text-muted">
                  [Contact channel to be confirmed]
                </p>
              </div>
            )}

            <ul className="mt-10 space-y-2 border-t border-line pt-6 text-[15px]">
              <li>
                <span className="text-muted">Email:</span>{" "}
                {contact.email ?? "[To be confirmed]"}
              </li>
              <li>
                <span className="text-muted">LinkedIn:</span>{" "}
                {contact.linkedin ?? "[To be confirmed]"}
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
