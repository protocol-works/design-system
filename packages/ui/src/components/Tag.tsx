import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type TagTone =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "error"
  | "muted";

export type TagProps = {
  tone?: TagTone;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLSpanElement>, "children">;

const toneStyle: Record<
  TagTone,
  { background: string; color: string; border: string }
> = {
  neutral: {
    background:
      "color-mix(in srgb, var(--pw-color-foreground) 6%, transparent)",
    color: "var(--pw-color-foreground)",
    border: "color-mix(in srgb, var(--pw-color-foreground) 15%, transparent)",
  },
  accent: {
    background: "color-mix(in srgb, var(--pw-color-accent) 8%, transparent)",
    color: "var(--pw-color-accent)",
    border: "color-mix(in srgb, var(--pw-color-accent) 25%, transparent)",
  },
  success: {
    background: "color-mix(in srgb, var(--pw-color-success) 8%, transparent)",
    color: "var(--pw-color-success)",
    border: "color-mix(in srgb, var(--pw-color-success) 25%, transparent)",
  },
  warning: {
    background: "color-mix(in srgb, var(--pw-color-warning) 8%, transparent)",
    color: "var(--pw-color-warning)",
    border: "color-mix(in srgb, var(--pw-color-warning) 25%, transparent)",
  },
  error: {
    background: "color-mix(in srgb, var(--pw-color-error) 8%, transparent)",
    color: "var(--pw-color-error)",
    border: "color-mix(in srgb, var(--pw-color-error) 25%, transparent)",
  },
  muted: {
    background: "transparent",
    color: "var(--pw-color-foreground-muted)",
    border: "var(--pw-color-rule)",
  },
};

export function Tag({
  tone = "neutral",
  className,
  children,
  style,
  ...rest
}: TagProps) {
  const toneValues = toneStyle[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-1 font-sans text-caption font-medium uppercase tracking-caption",
        className,
      )}
      style={{
        background: toneValues.background,
        color: toneValues.color,
        borderColor: toneValues.border,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
