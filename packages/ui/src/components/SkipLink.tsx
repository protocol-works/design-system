import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type SkipLinkProps = {
  children?: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

export function SkipLink({
  href = "#main",
  className,
  children = "Skip to main content",
  ...rest
}: SkipLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "sr-only font-sans text-caption font-medium uppercase tracking-caption",
        "focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[var(--pw-z-toast)] focus:inline-flex focus:items-center focus:bg-foreground focus:px-4 focus:py-2 focus:text-background",
        "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
        className,
      )}
      style={{ minHeight: "var(--pw-hit-target-min)" }}
      {...rest}
    >
      {children}
    </a>
  );
}
