import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";

export type StackGap = "tight" | "default" | "loose";
export type StackAlign = "start" | "center" | "end" | "stretch";

export type StackProps = {
  gap?: StackGap;
  align?: StackAlign;
  className?: string;
  children: ReactNode;
};

const gapValue: Record<StackGap, string> = {
  tight: "var(--pw-space-inline)",
  default: "1rem",
  loose: "var(--pw-space-block)",
};

const alignClass: Record<StackAlign, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

export function Stack<T extends ElementType = "div">({
  gap = "default",
  align,
  as,
  className,
  children,
  style,
  ...rest
}: PolymorphicProps<T, StackProps> & { style?: CSSProperties }) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      className={cn("flex flex-col", align && alignClass[align], className)}
      style={{ gap: gapValue[gap], ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
