import type { ElementType, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import type { PolymorphicProps } from "../../lib/polymorphic.js";

export type DisplayLevel = 1 | 2;

export type DisplayProps = {
  level?: DisplayLevel;
  className?: string;
  children: ReactNode;
};

const levelClass: Record<DisplayLevel, string> = {
  1: "text-display",
  2: "text-display-sm",
};

export function Display<T extends ElementType = "h1">({
  level = 1,
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, DisplayProps>) {
  const Tag = (as ?? "h1") as ElementType;
  return (
    <Tag
      className={cn(
        "font-display lowercase tracking-display",
        levelClass[level],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
