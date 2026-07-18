import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type SegmentedControlOption<T extends string> = {
  value: T;
  label: ReactNode;
  disabled?: boolean;
};

export type SegmentedControlProps<T extends string> = {
  value: T;
  options: SegmentedControlOption<T>[];
  onValueChange: (value: T) => void;
  label: string;
  className?: string;
};

export function SegmentedControl<T extends string>({
  value,
  options,
  onValueChange,
  label,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "inline-flex border border-rule bg-transparent p-1",
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={option.disabled}
            onClick={() => onValueChange(option.value)}
            className={cn(
              "min-h-hit-target px-3 font-sans text-caption font-medium uppercase tracking-caption outline-none transition-colors duration-quick ease-edit",
              "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
              selected
                ? "bg-foreground text-background"
                : "text-foreground-muted hover:bg-foreground/5 hover:text-foreground",
              option.disabled &&
                "cursor-not-allowed opacity-[var(--pw-opacity-disabled)]",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
