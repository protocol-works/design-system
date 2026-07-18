import { useId } from "react";
import { Button } from "./Button.js";
import { Input } from "./Input.js";
import { cn } from "../lib/cn.js";
import { controlLabelClass, type ControlSize } from "../lib/controlSize.js";

export type NumberFieldProps = {
  value: number;
  onValueChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  size?: ControlSize;
  className?: string;
};

function clamp(value: number, min?: number, max?: number): number {
  return Math.min(
    max ?? Number.POSITIVE_INFINITY,
    Math.max(min ?? Number.NEGATIVE_INFINITY, value),
  );
}

export function NumberField({
  value,
  onValueChange,
  label,
  min,
  max,
  step = 1,
  disabled = false,
  size = "md",
  className,
}: NumberFieldProps) {
  const id = useId();
  const update = (next: number) => onValueChange(clamp(next, min, max));

  return (
    <div className={cn("grid", size === "sm" ? "gap-1" : "gap-2", className)}>
      <label
        htmlFor={id}
        className={cn("font-sans font-medium", controlLabelClass[size])}
      >
        {label}
      </label>
      <div className="flex items-stretch">
        <Button
          variant="outline"
          size={size}
          aria-label={`Decrease ${label}`}
          disabled={disabled || (min != null && value <= min)}
          onClick={() => update(value - step)}
        >
          −
        </Button>
        <Input
          id={id}
          size={size}
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onChange={(event) => {
            const next = event.currentTarget.valueAsNumber;
            if (Number.isFinite(next)) update(next);
          }}
          className="min-w-0 border-x-0 text-center"
        />
        <Button
          variant="outline"
          size={size}
          aria-label={`Increase ${label}`}
          disabled={disabled || (max != null && value >= max)}
          onClick={() => update(value + step)}
        >
          +
        </Button>
      </div>
    </div>
  );
}
