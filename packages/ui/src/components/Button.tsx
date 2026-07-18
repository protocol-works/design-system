import type { ElementType, ReactNode } from "react";
import { cn } from "../lib/cn.js";
import type { PolymorphicProps } from "../lib/polymorphic.js";
import type { Surface } from "../lib/surface.js";

export type ButtonVariant = "primary" | "outline" | "ghost";

export type ButtonProps = {
  variant?: ButtonVariant;
  surface?: Surface;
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

export function Button<T extends ElementType = "button">({
  as,
  variant = "outline",
  surface = "light",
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
      className={cn(
        "inline-flex items-center justify-center gap-2 px-5 font-sans text-caption font-medium uppercase tracking-caption outline-none transition-colors",
        "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
        "disabled:cursor-not-allowed disabled:opacity-[var(--pw-opacity-disabled)]",
        variantClass[surface][variant],
        className,
      )}
      style={{
        minHeight: "var(--pw-hit-target-min)",
        transitionDuration: "var(--pw-duration-quick)",
        transitionTimingFunction: "var(--pw-ease-edit)",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
