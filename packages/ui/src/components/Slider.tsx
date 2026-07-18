import { useId } from "react";
import { cn } from "../lib/cn.js";

export type SliderProps = {
  value: number;
  onValueChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showValue?: boolean;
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
  className,
}: SliderProps) {
  const id = useId();

  return (
    <div className={cn("grid gap-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="font-sans text-caption font-medium uppercase tracking-caption"
        >
          {label}
        </label>
        {showValue ? (
          <output className="font-mono text-signal">{value}</output>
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
        className="min-h-hit-target w-full cursor-pointer accent-accent disabled:cursor-not-allowed disabled:opacity-[var(--pw-opacity-disabled)]"
      />
    </div>
  );
}
