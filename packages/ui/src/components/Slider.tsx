import { useId } from "react";
import { cn } from "../lib/cn.js";
import {
  controlHeightClass,
  controlLabelClass,
  type ControlSize,
} from "../lib/controlSize.js";

export type SliderProps = {
  value: number;
  onValueChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showValue?: boolean;
  size?: ControlSize;
  className?: string;
};

export function Slider({
  value,
  onValueChange,
  label,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showValue = true,
  size = "md",
  className,
}: SliderProps) {
  const id = useId();

  return (
    <div className={cn("grid", size === "sm" ? "gap-1" : "gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className={cn("font-sans font-medium", controlLabelClass[size])}
        >
          {label}
        </label>
        {showValue ? (
          <output
            htmlFor={id}
            className={cn(
              "font-mono",
              size === "sm" ? "text-caption" : "text-signal",
            )}
          >
            {value}
          </output>
        ) : null}
      </div>
      <input
        id={id}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)}
        className={cn(
          "w-full cursor-pointer accent-accent disabled:cursor-not-allowed disabled:opacity-[var(--pw-opacity-disabled)]",
          controlHeightClass[size],
        )}
      />
    </div>
  );
}
