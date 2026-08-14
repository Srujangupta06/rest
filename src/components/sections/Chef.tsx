import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export function Chef() {
  if (!site.flags.showChef || !site.chef) {
    return null;
  }

  const { chef } = site;

  return (
    <section className="border-t border-border bg-bg py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-12 xl:grid-cols-[minmax(0,22rem)_1fr] xl:gap-16">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[16rem] overflow-hidden rounded-2xl bg-surface sm:max-w-[18rem] lg:mx-0 lg:max-w-none">
            <Image
              src={chef.image.src}
              alt={chef.image.alt}
              fill
              sizes="(max-width: 1024px) 288px, 352px"
              className="object-cover object-center"
            />
          </div>
          <div className="max-w-xl lg:py-2">
            <SectionHeading eyebrow="Chef" title={chef.name} />
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-accent">
              {chef.title}
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted sm:mt-6">
              {chef.bio}
            </p>
            {chef.quote ? (
              <blockquote className="mt-6 border-l-2 border-accent pl-5 font-display text-xl leading-snug text-ink sm:mt-8 sm:text-2xl">
                {chef.quote}
              </blockquote>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
