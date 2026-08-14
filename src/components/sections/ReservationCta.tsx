import Image from "next/image";
import { CalendarCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";

export function ReservationCta() {
  return (
    <section
      id="reserve"
      className="scroll-mt-28 border-t border-border bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="home-reserve-heading"
    >
      <Container>
        <div className="relative mx-auto h-[clamp(16rem,42vw,22rem)] w-full overflow-hidden rounded-3xl border border-accent/15 shadow-[0_20px_50px_rgba(40,28,12,0.07)]">
          <Image
            src="/reservation-img.png"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="h-full w-full object-cover object-center"
            aria-hidden
            priority={false}
          />

          <div className="absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-center px-[4%] py-[6%] text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
              Ready to dine?
            </p>
            <h2
              id="home-reserve-heading"
              className="mx-auto mt-3 max-w-[90%] font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-snug text-ink"
            >
              Where meals become memories
            </h2>
            <p className="mx-auto mt-3 max-w-[70%] text-[clamp(0.875rem,1.6vw,1.125rem)] leading-relaxed text-muted">
              Choose your date, time, and party size, and let us take care of the
              rest.
            </p>

            <div className="mt-[4%] flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Button
                href="/contact#reserve"
                className="w-full px-7 py-3.5 text-base sm:w-auto"
                iconStart={<CalendarCheck strokeWidth={1.75} />}
              >
                Book a Table
              </Button>
              <Button
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                variant="secondary"
                className="w-full border-ink/20 bg-white/85 px-7 py-3.5 text-base backdrop-blur-sm sm:w-auto"
                iconStart={<Phone strokeWidth={1.75} />}
              >
                Call Us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
