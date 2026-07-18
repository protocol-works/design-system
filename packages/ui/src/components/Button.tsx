import type { ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import {
  controlHeightClass,
  controlLabelClass,
  type ControlSize,
} from "../lib/controlSize.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";
import type { Surface } from "../lib/surface.js";

export type ButtonVariant = "primary" | "outline" | "ghost";

export type ButtonProps = {
  variant?: ButtonVariant;
  surface?: Surface;
  size?: ControlSize;
  className?: string;
  children: ReactNode;
};

const variantClass: Record<Surface, Record<ButtonVariant, string>> = {
  light: {
    primary:
      "bg-foreground text-background hover:bg-foreground/85 active:bg-foreground/95",
    outline:
      "border border-foreground bg-transparent text-foreground hover:bg-foreground/5 active:bg-foreground/10",
    ghost:
      "bg-transparent text-foreground hover:bg-foreground/5 active:bg-foreground/10",
  },
  dark: {
    primary:
      "bg-[var(--pw-surface-dark-foreground)] text-[var(--pw-surface-dark-background)] hover:bg-[var(--pw-surface-dark-foreground)]/85 active:bg-[var(--pw-surface-dark-foreground)]/95",
    outline:
      "border border-[var(--pw-surface-dark-foreground)] bg-transparent text-[var(--pw-surface-dark-foreground)] hover:bg-[color-mix(in_srgb,var(--pw-surface-dark-foreground)_10%,transparent)] active:bg-[color-mix(in_srgb,var(--pw-surface-dark-foreground)_15%,transparent)]",
    ghost:
      "bg-transparent text-[var(--pw-surface-dark-foreground)] hover:bg-[color-mix(in_srgb,var(--pw-surface-dark-foreground)_10%,transparent)] active:bg-[color-mix(in_srgb,var(--pw-surface-dark-foreground)_15%,transparent)]",
  },
  accent: {
    primary:
      "bg-[var(--pw-surface-accent-foreground)] text-[var(--pw-surface-accent-background)] hover:bg-[var(--pw-surface-accent-foreground)]/90 active:bg-[var(--pw-surface-accent-foreground)]/95",
    outline:
      "border border-[var(--pw-surface-accent-foreground)] bg-transparent text-[var(--pw-surface-accent-foreground)] hover:bg-[color-mix(in_srgb,var(--pw-surface-accent-foreground)_10%,transparent)] active:bg-[color-mix(in_srgb,var(--pw-surface-accent-foreground)_15%,transparent)]",
    ghost:
      "bg-transparent text-[var(--pw-surface-accent-foreground)] hover:bg-[color-mix(in_srgb,var(--pw-surface-accent-foreground)_10%,transparent)] active:bg-[color-mix(in_srgb,var(--pw-surface-accent-foreground)_15%,transparent)]",
  },
  signal: {
    primary:
      "bg-[var(--pw-surface-signal-foreground)] text-[var(--pw-surface-signal-background)] hover:bg-[var(--pw-surface-signal-foreground)]/85 active:bg-[var(--pw-surface-signal-foreground)]/95",
    outline:
      "border border-[var(--pw-surface-signal-foreground)] bg-transparent text-[var(--pw-surface-signal-foreground)] hover:bg-[var(--pw-surface-signal-foreground)]/10 active:bg-[var(--pw-surface-signal-foreground)]/15",
    ghost:
      "bg-transparent text-[var(--pw-surface-signal-foreground)] hover:bg-[var(--pw-surface-signal-foreground)]/10 active:bg-[var(--pw-surface-signal-foreground)]/15",
  },
};

type ButtonClassNameOptions = {
  variant: ButtonVariant;
  surface: Surface;
  size: ControlSize;
  iconOnly?: boolean;
  className?: string;
};

export function buttonClassNames({
  variant,
  surface,
  size,
  iconOnly = false,
  className,
}: ButtonClassNameOptions) {
  return cn(
    "inline-flex items-center justify-center gap-2 font-sans font-medium outline-none transition-colors duration-quick ease-edit motion-reduce:transition-none",
    "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
    "disabled:cursor-not-allowed disabled:opacity-[var(--pw-opacity-disabled)]",
    controlHeightClass[size],
    controlLabelClass[size],
    iconOnly
      ? size === "sm"
        ? "w-control-compact shrink-0"
        : "w-control-default shrink-0"
      : size === "sm"
        ? "px-3"
        : "px-5",
    variantClass[surface][variant],
    className,
  );
}

export function Button<T extends ElementType = "button">({
  as,
  variant = "outline",
  surface = "light",
  size = "md",
  className,
  children,
  ...rest
}: PolymorphicProps<T, ButtonProps>) {
  const Tag = (as ?? "button") as ElementType;
  const tagSpecificProps =
    Tag === "button"
      ? { type: (rest as { type?: string }).type ?? "button" }
      : {};

  return (
    <Tag
      {...tagSpecificProps}
      className={buttonClassNames({
        variant,
        surface,
        size,
        className,
      })}
      {...rest}
    >
      {children}
    </Tag>
  );
}
