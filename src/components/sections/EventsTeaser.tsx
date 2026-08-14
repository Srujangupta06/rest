import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export function EventsTeaser() {
  if (!site.flags.showEvents || site.events.length === 0) {
    return null;
  }

  return (
    <section className="border-y border-border py-20 sm:py-28">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Private dining & events"
            title="Gatherings, done quietly."
            description="Birthdays, client dinners, and seasonal tasting nights — planned with the same care as the dining room."
          />
          <Button
            href="/events"
            variant="secondary"
            className="shrink-0 self-start"
            iconEnd={<ArrowRight strokeWidth={1.75} />}
          >
            Explore events
          </Button>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {site.events.map((event) => (
            <li key={event.id}>
              <h3 className="font-display text-2xl text-ink">{event.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {event.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
