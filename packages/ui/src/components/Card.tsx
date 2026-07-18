import type { ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";

export type CardVariant = "flat" | "raised";

export type CardProps = {
  variant?: CardVariant;
  className?: string;
  children: ReactNode;
};

const variantClass: Record<CardVariant, string> = {
  flat: "border border-foreground/10 bg-background",
  raised: "border border-foreground/10 bg-background shadow-edit",
};

export function Card<T extends ElementType = "div">({
  variant = "flat",
  as,
  className,
  children,
  style,
  ...rest
}: PolymorphicProps<T, CardProps>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      className={cn(variantClass[variant], className)}
      style={{ padding: "var(--pw-panel-padding)", ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
