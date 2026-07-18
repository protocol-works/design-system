import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn.js";

export type TextareaProps = {
  invalid?: boolean;
  className?: string;
} & Omit<ComponentPropsWithRef<"textarea">, "className">;

export function Textarea({
  invalid = false,
  className,
  rows = 4,
  ...rest
}: TextareaProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn(
        "w-full resize-y border border-foreground/25 bg-transparent px-3 py-2 font-sans text-body outline-none transition-colors",
        "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
        "disabled:cursor-not-allowed disabled:opacity-[var(--pw-opacity-disabled)]",
        "placeholder:opacity-[var(--pw-opacity-subtle)]",
        invalid && "border-state-error",
        className,
      )}
      style={{
        transitionDuration: "var(--pw-duration-quick)",
        transitionTimingFunction: "var(--pw-ease-edit)",
      }}
      {...rest}
    />
  );
}
