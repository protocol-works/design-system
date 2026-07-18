import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type StatusTone = "success" | "warning" | "error" | "info" | "muted";

export type StatusProps = {
  tone?: StatusTone;
  pulse?: boolean;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLSpanElement>, "children">;

const toneColor: Record<StatusTone, string> = {
  success: "var(--pw-color-success)",
  warning: "var(--pw-color-warning)",
  error: "var(--pw-color-error)",
  info: "var(--pw-color-accent)",
  muted: "var(--pw-color-foreground-muted)",
};

export function Status({
  tone = "info",
  pulse = false,
  className,
  children,
  ...rest
}: StatusProps) {
  const color = toneColor[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-sans text-caption font-medium uppercase tracking-caption",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block size-2 rounded-full",
          pulse && "animate-pulse",
        )}
        style={{ background: color }}
      />
      <span style={{ color }}>{children}</span>
    </span>
  );
}
