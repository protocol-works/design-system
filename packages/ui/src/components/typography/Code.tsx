import type { ElementType, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import type { PolymorphicProps } from "../../lib/polymorphic.js";

export type CodeProps = {
  className?: string;
  children: ReactNode;
};

export function Code<T extends ElementType = "code">({
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, CodeProps>) {
  const Tag = (as ?? "code") as ElementType;
  return (
    <Tag className={cn("font-mono text-signal", className)} {...rest}>
      {children}
    </Tag>
  );
}
