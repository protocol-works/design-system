import type { ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";

export type SectionWidth = "narrow" | "prose" | "wide" | "content" | "page";
export type SectionSpacing = "tight" | "default" | "loose";

export type SectionProps = {
  width?: SectionWidth;
  spacing?: SectionSpacing;
  className?: string;
  children: ReactNode;
};

const widthClass: Record<SectionWidth, string> = {
  narrow: "max-w-[var(--pw-width-narrow)]",
  prose: "max-w-[var(--pw-width-prose)]",
  wide: "max-w-[var(--pw-width-wide)]",
  content: "max-w-[var(--pw-width-content)]",
  page: "max-w-[var(--pw-width-page)]",
};

const spacingClass: Record<SectionSpacing, string> = {
  tight: "py-[var(--pw-space-block)]",
  default: "py-[var(--pw-space-section)]",
  loose: "py-[calc(var(--pw-space-section)*1.5)]",
};

export function Section<T extends ElementType = "section">({
  width = "content",
  spacing = "default",
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, SectionProps>) {
  const Tag = (as ?? "section") as ElementType;
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-[var(--pw-inset-page)] md:px-[var(--pw-inset-page-wide)]",
        widthClass[width],
        spacingClass[spacing],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
