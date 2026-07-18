import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type QuoteProps = {
  attribution?: ReactNode;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

export function Quote({
  attribution,
  className,
  children,
  style,
  ...rest
}: QuoteProps) {
  return (
    <figure
      className={cn(
        "border-l-thick pl-6 font-display text-display-sm",
        className,
      )}
      style={{ borderLeftColor: "var(--pw-color-accent)", ...style }}
      {...rest}
    >
      <blockquote className="font-sans text-body">{children}</blockquote>
      {attribution ? (
        <figcaption className="mt-4 font-sans text-caption font-medium uppercase tracking-caption opacity-70">
          {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}
