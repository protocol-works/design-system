import type { ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn.js";
import { controlHeightClass, type ControlSize } from "../lib/controlSize.js";

export type InputProps = {
  invalid?: boolean;
  size?: ControlSize;
  className?: string;
} & Omit<ComponentPropsWithRef<"input">, "className" | "size">;

export function Input({
  invalid = false,
  size = "md",
  className,
  type = "text",
  ...rest
}: InputProps) {
  return (
    <input
      type={type}
      aria-invalid={invalid || undefined}
      className={cn(
        "w-full border border-foreground/25 bg-transparent font-sans outline-none transition-colors duration-quick ease-edit motion-reduce:transition-none",
        "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
        "disabled:cursor-not-allowed disabled:opacity-[var(--pw-opacity-disabled)]",
        "placeholder:opacity-[var(--pw-opacity-subtle)]",
        controlHeightClass[size],
        size === "sm" ? "px-2 py-1 text-signal" : "px-3 py-2 text-body",
        invalid && "border-state-error",
        className,
      )}
      {...rest}
    />
  );
}
