"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

function wrapIndex(index: number, length: number) {
  return (index + length) % length;
}

export function Proof() {
  const reviews = site.reviews;
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const count = reviews.length;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (count === 0) return;
      setVisible(false);
      window.setTimeout(() => {
        setActiveIndex(wrapIndex(nextIndex, count));
        setVisible(true);
      }, 180);
    },
    [count],
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  if (!site.flags.showReviews || count === 0) {
    return null;
  }

  const review = reviews[activeIndex];
  const rating = review.rating ?? 5;

  return (
    <section className="border-t border-border bg-cream py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading
            align="center"
            eyebrow="Guest stories"
            title="Loved plates, real words."
            description="One dish. One guest. Browse through the plates people talk about most."
          />
        </div>

        <div className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <div className="flex items-center justify-between gap-4 px-1">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-border bg-cream-card text-ink shadow-sm transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </button>

            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              <span className="text-ink">{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="mx-2 text-cream-border">/</span>
              <span>{String(count).padStart(2, "0")}</span>
              <span className="ml-3 hidden text-accent sm:inline">{review.dish}</span>
            </p>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-border bg-cream-card text-ink shadow-sm transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </button>
          </div>

          <div aria-live="polite" className="relative mt-6">
            <article
              key={review.id}
              className={`overflow-hidden rounded-3xl border border-cream-border bg-cream-card shadow-[0_24px_60px_rgba(40,28,12,0.08)] transition-all duration-300 ease-out motion-reduce:transition-none ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
            >
              <div className="grid lg:grid-cols-2">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[22rem]">
                  <Image
                    src={review.image.src}
                    alt={review.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority={activeIndex === 0}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink/10"
                    aria-hidden
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-on-accent">
                    {review.dish}
                  </span>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div
                    className="flex gap-1"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`h-4 w-4 ${
                          index < rating
                            ? "fill-accent text-accent"
                            : "fill-transparent text-cream-border"
                        }`}
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    ))}
                  </div>

                  <blockquote className="mt-6 font-display text-2xl leading-snug text-ink sm:text-3xl">
                    “{review.quote}”
                  </blockquote>

                  <footer className="mt-8 border-t border-cream-border pt-5">
                    <p className="text-sm font-medium text-ink">
                      — {review.author}
                      {review.source ? (
                        <span className="font-normal text-muted">
                          {" "}
                          · {review.source}
                        </span>
                      ) : null}
                    </p>
                  </footer>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Review slides">
            {reviews.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show ${item.dish} review`}
                onClick={() => goTo(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-7 bg-accent"
                    : "w-2 bg-cream-border hover:bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
