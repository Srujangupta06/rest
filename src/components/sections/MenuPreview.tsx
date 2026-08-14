import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatPrice, menuCategories } from "@/lib/menu";

export function MenuPreview() {
  if (menuCategories.length === 0) {
    return null;
  }

  return (
    <Container as="section" className="py-20 sm:py-28">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Menu"
          title="A look at the board."
          description="Starters through dessert — built around what is peaking this week."
        />
        <Button
          href="/menu"
          variant="secondary"
          className="shrink-0 self-start sm:self-auto"
          iconEnd={<ArrowRight strokeWidth={1.75} />}
        >
          View full menu
        </Button>
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-2">
        {menuCategories.map((category) => (
          <div key={category.id}>
            <h3 className="font-display text-2xl text-ink">{category.name}</h3>
            <ul className="mt-5 space-y-4">
              {category.items.slice(0, 3).map((item) => (
                <li
                  key={item.id}
                  className="flex items-baseline justify-between gap-6 border-b border-border pb-4"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    <p className="mt-1 text-sm text-muted">{item.description}</p>
                  </div>
                  <p className="shrink-0 text-sm text-muted">
                    {formatPrice(item.price)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  );
}
