import { useId, type ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

export function Switch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
  className,
  "aria-label": ariaLabel,
}: SwitchProps) {
  const labelId = useId();
  const descriptionId = useId();

  return (
    <div
      className={cn(
        "flex min-h-hit-target items-center gap-3 font-sans",
        disabled && "opacity-[var(--pw-opacity-disabled)]",
        className,
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label ? undefined : (ariaLabel ?? "Switch")}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className="inline-flex min-h-hit-target min-w-hit-target shrink-0 items-center justify-center outline-none focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]"
      >
        <span
          aria-hidden="true"
          className={cn(
            "relative block h-6 w-11 rounded-full border transition-colors duration-quick ease-edit",
            checked ? "border-accent bg-accent" : "border-rule bg-transparent",
          )}
        >
          <span
            className={cn(
              "absolute top-1 block size-4 rounded-full bg-background shadow-soft transition-transform duration-quick ease-edit",
              checked ? "translate-x-6" : "translate-x-1",
            )}
          />
        </span>
      </button>
      {label || description ? (
        <span className="grid gap-0.5">
          {label ? (
            <span id={labelId} className="text-body font-medium">
              {label}
            </span>
          ) : null}
          {description ? (
            <span
              id={descriptionId}
              className="text-caption text-foreground-muted"
            >
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}
