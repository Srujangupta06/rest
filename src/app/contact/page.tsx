import type { Metadata } from "next";
import {
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { IconLabel } from "@/components/ui/IconLabel";
import { formatAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact and reservations at ${site.name}, ${site.city}. Hours, location, and book a table.`,
  openGraph: {
    title: `Contact | ${site.name}`,
    description: `Visit ${site.name} at ${formatAddress()}.`,
  },
};

export default function ContactPage() {
  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.22em] text-muted">Contact</p>
        <h1 className="mt-3 text-4xl text-ink sm:text-5xl">
          Visit &amp; reserve
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Join us for dinner in {site.city}. Request a table below, or reach out
          directly — we&apos;ll get back to you soon.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="font-display text-2xl text-ink">
            <IconLabel icon={<MapPin strokeWidth={1.75} />}>Location</IconLabel>
          </h2>
          <p className="mt-4 pl-[1.625rem] text-base text-ink">
            {formatAddress()}
          </p>
          <dl className="mt-6 space-y-3 text-sm text-muted">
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
          <div className="mt-6">
            <Button
              href={site.mapsUrl}
              variant="secondary"
              iconStart={<MapPin strokeWidth={1.75} />}
            >
              Open in Maps
            </Button>
          </div>

          <h2 className="mt-12 font-display text-2xl text-ink">
            <IconLabel icon={<Clock strokeWidth={1.75} />}>Hours</IconLabel>
          </h2>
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
        </div>

        <section
          id="reserve"
          className="scroll-mt-28 border border-border bg-surface p-6 sm:p-8"
          aria-labelledby="reserve-heading"
        >
          <h2
            id="reserve-heading"
            className="font-display text-2xl text-ink"
          >
            <IconLabel icon={<CalendarCheck strokeWidth={1.75} />}>
              Book a table
            </IconLabel>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Tell us when you&apos;d like to join us. This is a demo request form —
            it validates locally and does not book a real table yet.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </section>
      </div>
    </Container>
  );
}
