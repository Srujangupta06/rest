"use client";

import Link from "next/link";
import { CalendarCheck, Menu, Search, ShoppingCart, X } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { useAutoHideOnScroll } from "@/hooks/useAutoHideOnScroll";
import { getPrimaryNav, site } from "@/lib/site";

const NAV_BAR_HEIGHT = 76;

const iconButtonClass =
  "inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-accent";

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const nav = getPrimaryNav();
  const cartHref =
    site.flags.showOrderOnline && site.orderOnlineUrl
      ? site.orderOnlineUrl
      : "/contact";

  useAutoHideOnScroll(headerRef, {
    threshold: 12,
    enabled: !open,
  });

  return (
    <>
      <div style={{ height: NAV_BAR_HEIGHT }} aria-hidden />

      <header
        ref={headerRef}
        className="brand-wash fixed inset-x-0 top-0 z-50 border-b border-accent/15 shadow-[0_1px_0_rgba(40,28,12,0.04),0_12px_28px_rgba(40,28,12,0.05)] backdrop-blur-xl transition-transform duration-300 ease-in-out will-change-transform"
      >
        <Container className="grid h-[76px] grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            className="justify-self-start font-display text-xl tracking-tight text-ink no-underline"
            onClick={() => setOpen(false)}
          >
            {site.name}
          </Link>

          <nav
            className="hidden items-center justify-center gap-8 md:flex"
            aria-label="Primary"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted no-underline transition-colors hover:text-ink 2xl:text-base"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-self-end gap-2 sm:gap-3 2xl:gap-4">
            <Link
              href="/menu"
              className={iconButtonClass}
              aria-label="Search menu"
              title="Search menu"
            >
              <Search className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </Link>

            <Link
              href={cartHref}
              className={iconButtonClass}
              aria-label="Cart"
              title="Cart"
              {...(cartHref.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <ShoppingCart className="h-5 w-5" strokeWidth={1.75} aria-hidden />
            </Link>

            <Button
              href={site.cta.primary.href}
              className="ml-2 hidden sm:inline-flex 2xl:ml-3"
              iconStart={<CalendarCheck strokeWidth={1.75} />}
            >
              {site.cta.primary.label}
            </Button>

            <button
              type="button"
              className={`${iconButtonClass} md:hidden`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              )}
            </button>
          </div>
        </Container>

        {open ? (
          <Container
            as="nav"
            padOnly
            id="mobile-nav"
            className="border-t border-cream-border py-4 md:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-1 text-base text-ink no-underline"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2" onClick={() => setOpen(false)}>
                <Button
                  href={site.cta.primary.href}
                  className="w-full"
                  iconStart={<CalendarCheck strokeWidth={1.75} />}
                >
                  {site.cta.primary.label}
                </Button>
              </li>
            </ul>
          </Container>
        ) : null}
      </header>
    </>
  );
}
