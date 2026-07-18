import type { ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";

export type VisuallyHiddenProps = {
  className?: string;
  children: ReactNode;
};

export function VisuallyHidden<T extends ElementType = "span">({
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, VisuallyHiddenProps>) {
  const Tag = (as ?? "span") as ElementType;
  return (
    <Tag className={cn("sr-only", className)} {...rest}>
      {children}
    </Tag>
  );
}
