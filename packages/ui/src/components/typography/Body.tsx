import type { ElementType, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import type { PolymorphicProps } from "../../lib/polymorphic.js";

export type BodyProps = {
  className?: string;
  children: ReactNode;
};

export function Body<T extends ElementType = "p">({
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, BodyProps>) {
  const Tag = (as ?? "p") as ElementType;
  return (
    <Tag className={cn("font-sans text-body", className)} {...rest}>
      {children}
    </Tag>
  );
}
