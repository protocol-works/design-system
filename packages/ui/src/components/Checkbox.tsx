import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn.js";
import { controlHeightClass, type ControlSize } from "../lib/controlSize.js";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "type"
> & {
  label?: ReactNode;
  description?: ReactNode;
  size?: ControlSize;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      label,
      description,
      size = "md",
      className,
      disabled,
      id,
      "aria-describedby": ariaDescribedBy,
      ...rest
    },
    ref,
  ) {
    const reactId = useId();
    const inputId = id ?? reactId;
    const descriptionId = description ? `${reactId}-description` : undefined;
    const describedBy =
      [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;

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
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          className="size-4 shrink-0 rounded-tight border-rule bg-transparent accent-accent"
          {...rest}
          aria-describedby={describedBy}
        />
        {label || description ? (
          <span className="grid gap-0.5">
            {label ? (
              <label
                htmlFor={inputId}
                className={cn(
                  "font-medium",
                  disabled ? "cursor-not-allowed" : "cursor-pointer",
                  size === "sm" ? "text-signal" : "text-body",
                )}
              >
                {label}
              </label>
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
  },
);
