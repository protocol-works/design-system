import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import {
  controlHeightClass,
  controlLabelClass,
  type ControlSize,
} from "../lib/controlSize.js";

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
  size?: ControlSize;
  className?: string;
};

export function SegmentedControl<T extends string>({
  value,
  options,
  onValueChange,
  label,
  size = "md",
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
              "px-3 font-sans font-medium outline-none transition-colors duration-quick ease-edit motion-reduce:transition-none",
              "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
              controlHeightClass[size],
              controlLabelClass[size],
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
