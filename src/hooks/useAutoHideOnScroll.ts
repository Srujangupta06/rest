"use client";

import { useEffect, useRef, type RefObject } from "react";

type UseAutoHideOnScrollOptions = {
  /** Minimum scroll delta (px) before hide/show toggles. */
  threshold?: number;
  /** When false, navbar stays visible (e.g. mobile drawer open). */
  enabled?: boolean;
};

/**
 * Scroll-direction auto-hide for a fixed header.
 * Mutates transform on the element via ref — no React re-renders on scroll.
 */
export function useAutoHideOnScroll(
  elementRef: RefObject<HTMLElement | null>,
  { threshold = 12, enabled = true }: UseAutoHideOnScrollOptions = {},
) {
  const lastScrollYRef = useRef(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const setVisible = (visible: boolean) => {
      el.style.transform = visible ? "translateY(0)" : "translateY(-100%)";
    };

    setVisible(true);
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      requestAnimationFrame(() => {
        tickingRef.current = false;

        const currentY = window.scrollY;
        const lastY = lastScrollYRef.current;
        const delta = currentY - lastY;
        const minDelta = threshold;

        if (!enabled) {
          setVisible(true);
          lastScrollYRef.current = currentY;
          return;
        }

        if (currentY <= minDelta) {
          setVisible(true);
        } else if (delta > minDelta) {
          setVisible(false);
        } else if (delta < -minDelta) {
          setVisible(true);
        }

        lastScrollYRef.current = currentY;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      setVisible(true);
    };
  }, [elementRef, enabled, threshold]);

  useEffect(() => {
    if (!enabled && elementRef.current) {
      elementRef.current.style.transform = "translateY(0)";
    }
  }, [enabled, elementRef]);
}
