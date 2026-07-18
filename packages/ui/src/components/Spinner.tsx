import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn.js";
import { VisuallyHidden } from "./VisuallyHidden.js";

export type SpinnerSize = "sm" | "md" | "lg";

export type SpinnerProps = {
  size?: SpinnerSize;
  label?: string;
} & HTMLAttributes<HTMLSpanElement>;

const sizeVariable: Record<SpinnerSize, string> = {
  sm: "var(--pw-icon-sm)",
  md: "var(--pw-icon-md)",
  lg: "var(--pw-icon-lg)",
};

export function Spinner({
  size = "md",
  label = "Loading",
  className,
  ...rest
}: SpinnerProps) {
  const dimension = sizeVariable[size];
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center", className)}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="block rounded-full border-thick border-foreground/15 border-t-foreground motion-safe:animate-spin"
        style={{ width: dimension, height: dimension }}
      />
      <VisuallyHidden>{label}</VisuallyHidden>
    </span>
  );
}
