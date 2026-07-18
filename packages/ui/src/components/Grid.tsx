import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";

export type GridGap = "tight" | "default" | "loose";

export type GridProps = {
  minItemWidth?: string;
  cols?: number;
  gap?: GridGap;
  className?: string;
  children: ReactNode;
};

const gapValue: Record<GridGap, string> = {
  tight: "var(--pw-space-inline)",
  default: "1rem",
  loose: "var(--pw-space-block)",
};

export function Grid<T extends ElementType = "div">({
  minItemWidth = "16rem",
  cols,
  gap = "default",
  as,
  className,
  children,
  style,
  ...rest
}: PolymorphicProps<T, GridProps> & { style?: CSSProperties }) {
  const Tag = (as ?? "div") as ElementType;
  const gridTemplateColumns = cols
    ? `repeat(${cols}, minmax(0, 1fr))`
    : `repeat(auto-fit, minmax(${minItemWidth}, 1fr))`;

  return (
    <Tag
      className={cn("grid", className)}
      style={{ gridTemplateColumns, gap: gapValue[gap], ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
