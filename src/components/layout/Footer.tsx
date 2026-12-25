import Link from "next/link";
import Image from "next/image";
import { navLinks, contact } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { Copyright } from "@/components/layout/Copyright";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Image src="/logo.png" alt="Spearhead" width={920} height={192} className="h-7 w-auto" />
            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted">
              Technology that moves business forward.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Site
            </p>
            <ul className="mt-4 space-y-2.5">
              {[...navLinks, { label: "Contact", href: "#contact" }].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-muted">
              <li>{contact.email ?? "[Email to be confirmed]"}</li>
              <li>{contact.linkedin ?? "[LinkedIn to be confirmed]"}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-muted">
          <Copyright />
          <p>Technology Company &amp; Software Studio</p>
        </div>
      </Container>
    </footer>
  );
}
