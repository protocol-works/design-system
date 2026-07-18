import type { ElementType, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import type { PolymorphicProps } from "../../lib/polymorphic.js";

export type SignalProps = {
  className?: string;
  children: ReactNode;
};

export function Signal<T extends ElementType = "p">({
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, SignalProps>) {
  const Tag = (as ?? "p") as ElementType;
  return (
    <Tag className={cn("font-mono text-signal", className)} {...rest}>
      {children}
    </Tag>
  );
}
