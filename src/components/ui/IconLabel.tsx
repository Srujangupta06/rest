import type { ReactNode } from "react";

type IconLabelProps = {
  icon: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Inline icon + text row for contact details, hours labels, etc. */
export function IconLabel({ icon, children, className = "" }: IconLabelProps) {
  return (
    <span className={`inline-flex items-start gap-2.5 ${className}`.trim()}>
      <span className="mt-0.5 inline-flex shrink-0 text-accent [&_svg]:h-4 [&_svg]:w-4" aria-hidden>
        {icon}
      </span>
      <span>{children}</span>
    </span>
  );
}
