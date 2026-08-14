import Link from "next/link";
import {
  AtSign,
  Clock,
  Mail,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { IconLabel } from "@/components/ui/IconLabel";
import { formatAddress, formatHoursLine, getPrimaryNav, site } from "@/lib/site";

function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("instagram")) {
    return <AtSign className="h-4 w-4" strokeWidth={1.75} aria-hidden />;
  }
  if (key.includes("facebook")) {
    return <Share2 className="h-4 w-4" strokeWidth={1.75} aria-hidden />;
  }
  return <Share2 className="h-4 w-4" strokeWidth={1.75} aria-hidden />;
}

export function Footer() {
  const nav = getPrimaryNav();

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-accent/15">
      <div className="brand-wash absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />

      <Container className="relative z-10 grid gap-10 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <p className="font-display text-xl text-ink">{site.name}</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {site.tagline}
          </p>
          <ul className="flex flex-wrap gap-4 pt-2 text-sm text-muted">
            {site.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-ink"
                >
                  <SocialIcon label={item.label} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium tracking-wide text-ink">
            <IconLabel icon={<MapPin strokeWidth={1.75} />}>Visit</IconLabel>
          </p>
          <p className="pl-[1.625rem] text-sm text-muted">{formatAddress()}</p>
          <p className="text-sm text-muted">
            <a
              href={`tel:${site.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2.5 hover:text-ink"
            >
              <Phone className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden />
              {site.phone}
            </a>
          </p>
          <p className="text-sm text-muted">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2.5 hover:text-ink"
            >
              <Mail className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden />
              {site.email}
            </a>
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium tracking-wide text-ink">
            <IconLabel icon={<Clock strokeWidth={1.75} />}>Hours</IconLabel>
          </p>
          <ul className="space-y-1 pl-[1.625rem] text-sm text-muted">
            {site.hours.map((day) => (
              <li key={day.day}>{formatHoursLine(day)}</li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="relative z-10 border-t border-accent/15">
        <Container className="flex flex-col gap-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-4" aria-label="Footer">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            ))}
            <Link href="/contact#reserve" className="hover:text-ink">
              Reservations
            </Link>
          </nav>
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
