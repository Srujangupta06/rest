import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "secondaryOnDark" | "ghost";
  className?: string;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-accent text-on-accent hover:bg-accent-hover border border-transparent",
  secondary:
    "bg-transparent text-ink border border-ink/25 hover:border-ink/50",
  secondaryOnDark:
    "bg-transparent text-on-accent border border-on-accent/50 hover:border-on-accent",
  ghost: "bg-transparent text-ink hover:text-accent border border-transparent",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  iconStart,
  iconEnd,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm tracking-wide transition-colors ${variants[variant]} ${className}`;
  const external =
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:");

  const content = (
    <>
      {iconStart ? (
        <span className="inline-flex shrink-0 [&_svg]:h-4 [&_svg]:w-4" aria-hidden>
          {iconStart}
        </span>
      ) : null}
      <span>{children}</span>
      {iconEnd ? (
        <span className="inline-flex shrink-0 [&_svg]:h-4 [&_svg]:w-4" aria-hidden>
          {iconEnd}
        </span>
      ) : null}
    </>
  );

  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
