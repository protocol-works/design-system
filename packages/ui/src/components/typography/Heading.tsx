import type { ElementType, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import type { PolymorphicProps } from "../../lib/polymorphic.js";

export type HeadingLevel = 1 | 2 | 3;

export type HeadingProps = {
  level?: HeadingLevel;
  className?: string;
  children: ReactNode;
};

const levelClass: Record<HeadingLevel, string> = {
  1: "text-h1 font-bold tracking-h1",
  2: "text-h2 font-bold tracking-h2",
  3: "text-h3 font-semibold",
};

export function Heading<T extends ElementType = "h1">({
  level = 1,
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, HeadingProps>) {
  const Tag = (as ?? `h${level}`) as ElementType;
  return (
    <Tag className={cn("font-sans", levelClass[level], className)} {...rest}>
      {children}
    </Tag>
  );
}
