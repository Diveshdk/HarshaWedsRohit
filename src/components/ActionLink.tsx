import type { ReactNode } from "react";
import { isPlaceholder } from "@/content/wedding";

export const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/**
 * A link button that quietly disables itself while its target is still a
 * [PLACEHOLDER], so guests never tap a dead phone number or map.
 */
export default function ActionLink({
  href,
  value,
  children,
  variant = "outline",
  external,
  className = "",
}: {
  href: string;
  value?: string | null;
  children: ReactNode;
  variant?: "outline" | "solid" | "text";
  external?: boolean;
  className?: string;
}) {
  const disabled = value !== undefined && isPlaceholder(value);
  const base =
    variant === "solid"
      ? "bg-maroon text-ivory hover:bg-maroon-deep"
      : variant === "text"
        ? "text-maroon underline decoration-gold underline-offset-4 hover:text-terracotta"
        : "border border-maroon/70 text-maroon hover:bg-maroon hover:text-ivory";
  const cls = `inline-flex items-center gap-2 ${variant === "text" ? "" : "px-4 py-2"} text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-colors ${base} ${className}`;
  if (disabled)
    return (
      <span className={`${cls} cursor-not-allowed opacity-45 hover:bg-transparent hover:text-maroon`} title="Details to be confirmed" aria-disabled="true">
        {children}
      </span>
    );
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
