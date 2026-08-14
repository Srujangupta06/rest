import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { IconLabel } from "@/components/ui/IconLabel";
import { site } from "@/lib/site";

const eventIcons = [PartyPopper, CalendarDays, PartyPopper] as const;

export const metadata: Metadata = {
  title: "Events",
  description: `Private dining and events at ${site.name} in ${site.city}.`,
};

export default function EventsPage() {
  if (!site.flags.showEvents) {
    notFound();
  }

  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.22em] text-muted">Events</p>
        <h1 className="mt-3 text-4xl text-ink sm:text-5xl">
          Private dining &amp; gatherings
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Host a celebration or team dinner with the same seasonal cooking as
          the main room. Tell us the date and we&apos;ll shape the menu.
        </p>
      </div>

      <ul className="mt-14 grid gap-10 md:grid-cols-3">
        {site.events.map((event, index) => {
          const Icon = eventIcons[index % eventIcons.length];
          return (
            <li key={event.id} className="border-t border-border pt-6">
              <h2 className="font-display text-2xl text-ink">
                <IconLabel icon={<Icon strokeWidth={1.75} />}>
                  {event.title}
                </IconLabel>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {event.description}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-16">
        <Button
          href="/contact#reserve"
          iconStart={<CalendarDays strokeWidth={1.75} />}
        >
          Enquire about an event
        </Button>
      </div>
    </Container>
  );
}
