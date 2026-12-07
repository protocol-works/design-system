import type { HTMLAttributes } from "react";
import type { Surface } from "../lib/surface.js";

export type WordmarkVariant = "primary" | "compact" | "mark";

export type WordmarkProps = {
  variant?: WordmarkVariant;
  surface?: Surface;
  serifVar?: `--${string}`;
  sansVar?: `--${string}`;
  /** Explicit font-size in px. Omit to inherit the parent's font-size,
   *  which lets a wrapping element drive the size with `clamp()`, `em`,
   *  or container-query units for fluid responsive scaling. */
  size?: number;
} & Omit<HTMLAttributes<HTMLSpanElement>, "children">;

const variantContent: Record<
  WordmarkVariant,
  { open: string; serif: string; close: string; tail: string }
> = {
  primary: { open: "[", serif: "protocol", close: "]", tail: "works" },
  compact: { open: "[", serif: "p", close: "]", tail: "works" },
  mark: { open: "[", serif: "p", close: "]", tail: "w" },
};

const surfaceFallback: Record<Surface, { bracket: string; text?: string }> = {
  light: { bracket: "var(--pw-color-accent)" },
  dark: {
    bracket: "var(--pw-surface-dark-accent)",
    text: "var(--pw-surface-dark-foreground)",
  },
  accent: {
    bracket: "var(--pw-surface-accent-accent)",
    text: "var(--pw-surface-accent-foreground)",
  },
  signal: {
    bracket: "var(--pw-surface-signal-accent)",
    text: "var(--pw-surface-signal-foreground)",
  },
};

// The serif (`protocol`) and the brackets share a weight so the shape reads
// as one lockup; the tail (`works` / `w`) uses a lighter sans weight for
// contrast. `surface` sets sensible defaults for bracket + text color;
// per-instance overrides via the --wordmark-bracket-color CSS variable still
// win (used for non-enum surfaces).
const SERIF_WEIGHT = 400;
const TAIL_WEIGHT = 100;

export function Wordmark({
  variant = "primary",
  surface = "light",
  serifVar = "--pw-font-display",
  sansVar = "--pw-font-sans",
  size,
  className,
  style,
  ...rest
}: WordmarkProps) {
  const { open, serif, close, tail } = variantContent[variant];
  const { bracket, text } = surfaceFallback[surface];
  const bracketColor = `var(--wordmark-bracket-color, ${bracket})`;
  const sansFamily = `var(${sansVar})`;
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        fontSize: size,
        lineHeight: 1,
        color: text,
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          fontFamily: sansFamily,
          fontWeight: SERIF_WEIGHT,
          color: bracketColor,
        }}
      >
        {open}
      </span>
      <span
        style={{
          fontFamily: `var(${serifVar})`,
          fontWeight: SERIF_WEIGHT,
          textTransform: "lowercase",
        }}
      >
        {serif}
      </span>
      <span
        style={{
          fontFamily: sansFamily,
          fontWeight: SERIF_WEIGHT,
          color: bracketColor,
        }}
      >
        {close}
      </span>
      <span
        style={{
          fontFamily: sansFamily,
          fontWeight: TAIL_WEIGHT,
        }}
      >
        {tail}
      </span>
    </span>
  );
}
