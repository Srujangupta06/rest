import {
  CalendarCheck,
  Flame,
  Heart,
  Leaf,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";

const highlights = [
  { label: "Fresh", icon: Leaf },
  { label: "Authentic", icon: Flame },
  { label: "Homemade", icon: Heart },
] as const;

export function Hero() {
  return (
    <section className="relative isolate flex min-h-0 w-full flex-1 overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src="/hero-section-intro.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25"
        aria-hidden
      />

      <Container className="relative flex h-full w-full flex-col items-center justify-center py-12 text-center sm:py-16">
        <div className="reveal-up mx-auto flex w-full max-w-4xl flex-col items-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent sm:mb-5 sm:text-lg">
            Since {site.foundedYear}
          </p>
          <h1 className="whitespace-nowrap font-display text-4xl leading-[1.02] text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 2xl:text-8xl">
            {site.name}
          </h1>
          <p className="mt-5 max-w-xl text-xl leading-snug text-white sm:mt-6 sm:text-2xl md:text-[1.5rem]">
            {site.tagline}
          </p>
          <ul className="mt-6 flex items-center justify-center gap-4 sm:mt-8 sm:gap-6">
            {highlights.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="group flex cursor-pointer items-center gap-2.5 text-base font-medium tracking-[0.04em] text-white/80 transition-colors duration-300 hover:text-white sm:text-lg"
              >
                <Icon
                  className="size-5 transition-transform duration-300 group-hover:scale-110 sm:size-6"
                  strokeWidth={1.4}
                  aria-hidden
                />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap">
            <Button
              href={site.cta.primary.href}
              className="w-full px-7 py-3.5 text-base sm:w-auto"
              iconStart={<CalendarCheck strokeWidth={1.75} />}
            >
              {site.cta.primary.label}
            </Button>
            <Button
              href={site.cta.secondary.href}
              variant="secondaryOnDark"
              className="w-full border-white/55 px-7 py-3.5 text-base text-white hover:border-white sm:w-auto"
              iconStart={<UtensilsCrossed strokeWidth={1.75} />}
            >
              {site.cta.secondary.label}
            </Button>
            {site.flags.showOrderOnline && site.orderOnlineUrl ? (
              <Button
                href={site.orderOnlineUrl}
                variant="secondaryOnDark"
                className="w-full border-white/55 px-7 py-3.5 text-base text-white hover:border-white sm:w-auto"
                iconStart={<ShoppingBag strokeWidth={1.75} />}
              >
                Order online
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
