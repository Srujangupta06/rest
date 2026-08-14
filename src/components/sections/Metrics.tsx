import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";

export function Metrics() {
  if (site.metrics.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Restaurant at a glance"
      className="shrink-0 border-t border-border bg-bg py-6 sm:py-8 xl:py-7"
    >
      <Container className="flex items-center">
        <dl className="grid w-full grid-cols-3 gap-4 sm:gap-8">
          {site.metrics.map((metric) => (
            <div key={metric.value} className="flex flex-col items-center text-center">
              <dt className="order-2 mt-2 whitespace-nowrap text-sm text-muted sm:mt-3 sm:text-base">
                {metric.label}
              </dt>
              <dd className="order-1 font-display text-4xl leading-none text-ink sm:text-5xl md:text-6xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
