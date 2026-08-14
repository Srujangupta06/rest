import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

/**
 * Global page wrapper — edit these Tailwind classes to tune site-wide
 * horizontal padding and max width for every breakpoint.
 */
export const containerClassName =
  "mx-auto w-full max-w-6xl px-5 sm:px-6 md:px-8 lg:px-10 2xl:max-w-none 2xl:px-28";

/** Same X padding without max-width (full-bleed bands that still align gutters). */
export const containerPadClassName =
  "w-full px-5 sm:px-6 md:px-8 lg:px-10 2xl:px-28";

type ContainerProps<T extends ElementType = "div"> = {
  children: ReactNode;
  className?: string;
  as?: T;
  /** If true, only applies horizontal padding (no max-width / centering). */
  padOnly?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function Container<T extends ElementType = "div">({
  children,
  className = "",
  as,
  padOnly = false,
  ...rest
}: ContainerProps<T>) {
  const Tag = as || "div";
  const base = padOnly ? containerPadClassName : containerClassName;
  return (
    <Tag className={`${base} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
