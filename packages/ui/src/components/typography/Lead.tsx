import type { ElementType, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import type { PolymorphicProps } from "../../lib/polymorphic.js";

export type LeadProps = {
  className?: string;
  children: ReactNode;
};

export function Lead<T extends ElementType = "p">({
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, LeadProps>) {
  const Tag = (as ?? "p") as ElementType;
  return (
    <Tag className={cn("font-sans text-lead", className)} {...rest}>
      {children}
    </Tag>
  );
}
