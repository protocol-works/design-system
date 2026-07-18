import { useId, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { controlHeightClass, type ControlSize } from "../lib/controlSize.js";

export type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  size?: ControlSize;
  className?: string;
  "aria-label"?: string;
};

export function Switch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
  size = "md",
  className,
  "aria-label": ariaLabel,
}: SwitchProps) {
  const labelId = useId();
  const descriptionId = useId();

  return (
    <div
      className={cn(
        "flex items-center font-sans",
        controlHeightClass[size],
        size === "sm" ? "gap-2" : "gap-3",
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
        className={cn(
          "inline-flex shrink-0 items-center justify-center outline-none",
          "focus-visible:[outline-color:var(--pw-focus-color)] focus-visible:[outline-offset:var(--pw-focus-offset)] focus-visible:[outline-style:solid] focus-visible:[outline-width:var(--pw-focus-width)]",
          size === "sm"
            ? "min-h-control-compact min-w-control-compact"
            : "min-h-control-default min-w-control-default",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "relative block rounded-full border transition-colors duration-quick ease-edit motion-reduce:transition-none",
            size === "sm" ? "h-5 w-9" : "h-6 w-11",
            checked ? "border-accent bg-accent" : "border-rule bg-transparent",
          )}
        >
          <span
            className={cn(
              "absolute block rounded-full bg-background shadow-soft transition-transform duration-quick ease-edit motion-reduce:transition-none",
              size === "sm" ? "top-0.5 size-4" : "top-1 size-4",
              checked
                ? size === "sm"
                  ? "translate-x-4.5"
                  : "translate-x-6"
                : size === "sm"
                  ? "translate-x-0.5"
                  : "translate-x-1",
            )}
          />
        </span>
      </button>
      {label || description ? (
        <span className="grid gap-0.5">
          {label ? (
            <span
              id={labelId}
              className={cn(
                "font-medium",
                size === "sm" ? "text-signal" : "text-body",
              )}
            >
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
