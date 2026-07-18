import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";

export type ClusterGap = "tight" | "default" | "loose";
export type ClusterAlign = "start" | "center" | "end" | "baseline";
export type ClusterJustify = "start" | "center" | "end" | "between";

export type ClusterProps = {
  gap?: ClusterGap;
  align?: ClusterAlign;
  justify?: ClusterJustify;
  wrap?: boolean;
  className?: string;
  children: ReactNode;
};

const gapValue: Record<ClusterGap, string> = {
  tight: "var(--pw-space-inline)",
  default: "1rem",
  loose: "var(--pw-space-block)",
};

const alignClass: Record<ClusterAlign, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  baseline: "items-baseline",
};

const justifyClass: Record<ClusterJustify, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};

export function Cluster<T extends ElementType = "div">({
  gap = "default",
  align = "center",
  justify,
  wrap = true,
  as,
  className,
  children,
  style,
  ...rest
}: PolymorphicProps<T, ClusterProps> & { style?: CSSProperties }) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      className={cn(
        "flex",
        wrap && "flex-wrap",
        alignClass[align],
        justify && justifyClass[justify],
        className,
      )}
      style={{ gap: gapValue[gap], ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
