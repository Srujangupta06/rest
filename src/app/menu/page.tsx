import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { formatPrice, menuCategories } from "@/lib/menu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description: `Explore the ${site.cuisine.toLowerCase()} menu at ${site.name} in ${site.city}.`,
  openGraph: {
    title: `Menu | ${site.name}`,
    description: `Seasonal plates at ${site.name}, ${site.city}.`,
  },
};

export default function MenuPage() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.22em] text-muted">Menu</p>
        <h1 className="mt-3 text-4xl text-ink sm:text-5xl">What we&apos;re cooking</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          A seasonal board built around Pacific Northwest farms and waters.
          Ask your server about tonight&apos;s changes.
        </p>
      </div>

      <nav className="mt-10 flex flex-wrap gap-3" aria-label="Menu categories">
        {menuCategories.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="border border-border px-3 py-1.5 text-sm text-muted no-underline transition-colors hover:border-ink/40 hover:text-ink"
          >
            {category.name}
          </a>
        ))}
      </nav>

      <div className="mt-16 space-y-20">
        {menuCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-28"
            aria-labelledby={`${category.id}-heading`}
          >
            <h2
              id={`${category.id}-heading`}
              className="font-display text-3xl text-ink"
            >
              {category.name}
            </h2>
            <ul className="mt-8 divide-y divide-border border-t border-border">
              {category.items.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-6 py-8 sm:grid-cols-[minmax(0,7rem)_1fr_auto] sm:items-start"
                >
                  {item.image ? (
                    <div className="relative aspect-square overflow-hidden sm:max-w-[7rem]">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="hidden sm:block" aria-hidden />
                  )}
                  <div>
                    <h3 className="text-lg text-ink">{item.name}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                  <p className="text-sm text-muted sm:pt-1">
                    {formatPrice(item.price)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-16 border-t border-border pt-10">
        <p className="max-w-xl text-sm text-muted">
          Ready to join us? Reserve a table and we&apos;ll take care of the rest.
        </p>
        <div className="mt-5">
          <Button
            href={site.cta.primary.href}
            iconStart={<CalendarCheck strokeWidth={1.75} />}
          >
            {site.cta.primary.label}
          </Button>
        </div>
      </div>
    </Container>
  );
}
