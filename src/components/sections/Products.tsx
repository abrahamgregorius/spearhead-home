import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/data/products";

const productCategories = [
  "AI-powered applications",
  "Business software",
  "Automation platforms",
  "SaaS products",
  "Data-driven systems",
  "Digital tools",
];

export function Products() {
  return (
    <section id="products" className="py-18 md:py-24 lg:py-30">
      <Container>
        <Reveal direction="left">
          <SectionLabel>05 / Products</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.01em] sm:text-4xl lg:text-[44px]">
            Building products of our own.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            We develop independent software products that solve focused problems and
            create value beyond individual client projects.
          </p>
        </Reveal>

        {products.length > 0 ? (
          <Reveal delay={100} direction="right" className="mt-14 grid gap-8 md:grid-cols-2">
            {products.map((product) => (
              <article key={product.name} className="border-t border-line pt-6">
                <h3 className="text-xl font-medium tracking-[-0.01em]">{product.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {product.description}
                </p>
                <p className="mt-3 text-[13px] text-muted">{product.category}</p>
              </article>
            ))}
          </Reveal>
        ) : (
          <Reveal delay={100} direction="right" className="mt-14">
            <div className="max-w-2xl">
              <p className="text-lg leading-relaxed text-muted">
                Our product portfolio is growing. We are building independent software
                experiences that extend beyond individual client projects.
              </p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {productCategories.map((category) => (
                  <li
                    key={category}
                    className="rounded-full border border-line px-4 py-1.5 text-[13px] text-muted"
                  >
                    {category}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
