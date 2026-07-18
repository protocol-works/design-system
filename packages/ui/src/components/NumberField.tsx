import { useId } from "react";
import { Button } from "./Button.js";
import { Input } from "./Input.js";
import { cn } from "../lib/cn.js";

export type NumberFieldProps = {
  value: number;
  onValueChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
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
  className,
}: NumberFieldProps) {
  const id = useId();
  const update = (next: number) => onValueChange(clamp(next, min, max));

  return (
    <div className={cn("grid gap-2", className)}>
      <label
        htmlFor={id}
        className="font-sans text-caption font-medium uppercase tracking-caption"
      >
        {label}
      </label>
      <div className="flex items-stretch">
        <Button
          variant="outline"
          aria-label={`Decrease ${label}`}
          disabled={disabled || (min != null && value <= min)}
          className="px-3"
          onClick={() => update(value - step)}
        >
          −
        </Button>
        <Input
          id={id}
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
          aria-label={`Increase ${label}`}
          disabled={disabled || (max != null && value >= max)}
          className="px-3"
          onClick={() => update(value + step)}
        >
          +
        </Button>
      </div>
    </div>
  );
}
