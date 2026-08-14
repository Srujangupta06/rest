import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, UtensilsCrossed } from "lucide-react";
import { Chef } from "@/components/sections/Chef";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `The story behind ${site.name} — ${site.cuisine} dining in ${site.city}.`,
  openGraph: {
    title: `About | ${site.name}`,
    description: site.story.teaser,
  },
};

export default function AboutPage() {
  return (
    <>
      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              About
            </p>
            <h1 className="mt-3 max-w-xl text-4xl text-ink sm:text-5xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {site.story.teaser}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              {site.story.body}
            </p>
            <blockquote className="mt-10 max-w-xl border-l border-accent pl-5 font-display text-2xl leading-snug text-ink">
              {site.story.philosophy}
            </blockquote>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                href="/menu"
                iconStart={<UtensilsCrossed strokeWidth={1.75} />}
              >
                View menu
              </Button>
              <Button
                href={site.cta.primary.href}
                variant="secondary"
                iconStart={<CalendarCheck strokeWidth={1.75} />}
              >
                {site.cta.primary.label}
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden bg-surface">
            <Image
              src={site.heroImage.src}
              alt={site.heroImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Container>

      <Chef />
    </>
  );
}
