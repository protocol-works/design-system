import type { ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";
import type { Surface as SurfaceVariant } from "../lib/surface.js";

export type SurfaceProps = {
  variant?: SurfaceVariant;
  className?: string;
  children: ReactNode;
};

const surfaceClass: Record<SurfaceVariant, string> = {
  light: "pw-surface-light",
  dark: "pw-surface-dark",
  accent: "pw-surface-accent",
  signal: "pw-surface-signal",
};

export function Surface<T extends ElementType = "div">({
  variant = "light",
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, SurfaceProps>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag className={cn(surfaceClass[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
