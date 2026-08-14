import { CalendarCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { IconLabel } from "@/components/ui/IconLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatAddress, formatHoursLine, site } from "@/lib/site";

export function Visit() {
  return (
    <section className="border-t border-border bg-surface py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Visit"
            title={`Find us in ${site.city}.`}
            description={formatAddress()}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={site.cta.primary.href}
              iconStart={<CalendarCheck strokeWidth={1.75} />}
            >
              {site.cta.primary.label}
            </Button>
            <Button
              href={site.mapsUrl}
              variant="secondary"
              iconStart={<MapPin strokeWidth={1.75} />}
            >
              Open in Maps
            </Button>
          </div>
          <dl className="mt-10 space-y-3 text-sm text-muted">
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2.5 no-underline hover:text-ink"
                >
                  <Phone className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden />
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Email</dt>
              <dd>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 no-underline hover:text-ink"
                >
                  <Mail className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden />
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h3 className="font-display text-2xl text-ink">
            <IconLabel icon={<Clock strokeWidth={1.75} />}>Opening hours</IconLabel>
          </h3>
          <ul className="mt-6 space-y-3 text-sm text-muted">
            {site.hours.map((day) => (
              <li
                key={day.day}
                className="flex justify-between gap-6 border-b border-border pb-3"
              >
                <span>{day.day}</span>
                <span>
                  {day.closed || !day.open || !day.close
                    ? "Closed"
                    : `${day.open} – ${day.close}`}
                </span>
              </li>
            ))}
          </ul>
          <p className="sr-only">
            {site.hours.map((day) => formatHoursLine(day)).join(". ")}
          </p>
        </div>
      </Container>
    </section>
  );
}
