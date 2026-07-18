import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn.js";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label?: ReactNode;
  description?: ReactNode;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    { label, description, className, disabled, id, ...rest },
    ref,
  ) {
    const reactId = useId();
    const inputId = id ?? reactId;

    return (
      <label
        htmlFor={inputId}
        className={cn(
          "flex min-h-hit-target items-center gap-3 font-sans",
          disabled
            ? "cursor-not-allowed opacity-[var(--pw-opacity-disabled)]"
            : "cursor-pointer",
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
        />
        {label || description ? (
          <span className="grid gap-0.5">
            {label ? (
              <span className="text-body font-medium">{label}</span>
            ) : null}
            {description ? (
              <span className="text-caption text-foreground-muted">
                {description}
              </span>
            ) : null}
          </span>
        ) : null}
      </label>
    );
  },
);
