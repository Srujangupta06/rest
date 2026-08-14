"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  formatPrice,
  getItemsByCategory,
  menuCategories,
} from "@/lib/menu";
import { site } from "@/lib/site";

export function SignatureDishes() {
  const [selected, setSelected] = useState(menuCategories[0]?.id ?? "");
  const dishes = selected ? getItemsByCategory(selected) : [];
  const cartHref =
    site.flags.showOrderOnline && site.orderOnlineUrl
      ? site.orderOnlineUrl
      : "/contact";

  if (menuCategories.length === 0) {
    return null;
  }

  return (
    <section className="bg-cream py-20 sm:py-16">
      <Container>
        <div className="reveal-fade">
          <SectionHeading
            title="Explore our menu"
            description="Choose a category to see the plates we cook most — seasonal, fire-kissed, and meant to share."
          />
        </div>

        <div className="mt-12 overflow-x-auto hide-scrollbar">
          <ul className="flex w-max gap-6 px-1 py-1.5 sm:gap-8 sm:px-4" role="list">
            {menuCategories.map((category) => {
              const active = selected === category.id;
              return (
                <li key={category.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelected(category.id)}
                    aria-pressed={active}
                    className="group flex w-28 flex-col items-center gap-3 text-center sm:w-32"
                  >
                    <span
                      className={`rounded-full p-1 ${
                        active
                          ? "border-[3px] border-accent"
                          : "border-[3px] border-transparent"
                      }`}
                    >
                      <span className="relative block h-24 w-24 overflow-hidden rounded-full sm:h-28 sm:w-28">
                        <Image
                          src={category.image}
                          alt=""
                          fill
                          sizes="112px"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </span>
                    </span>
                    <span
                      className={`text-sm ${active ? "text-ink" : "text-muted"}`}
                    >
                      {category.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {dishes.length > 0 ? (
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 sm:gap-8 xl:grid-cols-4 xl:gap-6">
            {dishes.map((dish) => (
              <li
                key={dish.id}
                className="group overflow-hidden rounded-2xl border border-cream-border bg-cream-card p-3 shadow-[0_8px_24px_rgba(40,28,12,0.06)] sm:p-4"
              >
                {dish.image ? (
                  <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <Link
                      href={cartHref}
                      aria-label={`Add ${dish.name} to cart`}
                      className="absolute right-3 bottom-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-on-accent shadow-md no-underline transition-opacity duration-200 lg:pointer-events-none lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:opacity-100 lg:focus-visible:pointer-events-auto lg:focus-visible:opacity-100"
                    >
                      <ShoppingCart className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    </Link>
                  </div>
                ) : null}
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg leading-snug text-ink">
                    {dish.name}
                  </h3>
                  <p className="shrink-0 text-base text-muted">
                    {formatPrice(dish.price)}
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {dish.description}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-14 text-sm text-muted">
            No dishes in this category yet.
          </p>
        )}
      </Container>
    </section>
  );
}
