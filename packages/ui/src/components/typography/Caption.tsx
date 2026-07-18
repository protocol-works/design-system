import type { ElementType, ReactNode } from "react";
import { cn } from "../../lib/cn.js";
import type { PolymorphicProps } from "../../lib/polymorphic.js";

export type CaptionSize = "default" | "sm";

export type CaptionProps = {
  size?: CaptionSize;
  className?: string;
  children: ReactNode;
};

const sizeClass: Record<CaptionSize, string> = {
  default: "text-caption",
  sm: "text-caption-sm",
};

export function Caption<T extends ElementType = "p">({
  size = "default",
  as,
  className,
  children,
  ...rest
}: PolymorphicProps<T, CaptionProps>) {
  const Tag = (as ?? "p") as ElementType;
  return (
    <Tag
      className={cn(
        "font-sans font-medium uppercase tracking-caption",
        sizeClass[size],
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
