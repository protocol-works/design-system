import {
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn.js";
import { controlLabelClass, type ControlSize } from "../lib/controlSize.js";

export type FieldControlProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling";
  invalid?: boolean;
};

export type FieldProps = {
  label: ReactNode;
  helper?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  size?: ControlSize;
  className?: string;
  children: ReactElement<FieldControlProps>;
};

export function Field({
  label,
  helper,
  error,
  required = false,
  size = "md",
  className,
  children,
}: FieldProps) {
  const reactId = useId();
  const inputId = children.props.id ?? `${reactId}-input`;
  const helperId = helper ? `${reactId}-helper` : undefined;
  const errorId = error ? `${reactId}-error` : undefined;
  const describedBy =
    [children.props["aria-describedby"], errorId, helperId]
      .filter(Boolean)
      .join(" ") || undefined;
  const invalid =
    Boolean(error) ||
    children.props.invalid ||
    children.props["aria-invalid"] === true ||
    children.props["aria-invalid"] === "true";

  const enhancedChild = isValidElement<FieldControlProps>(children)
    ? cloneElement(children, {
        id: inputId,
        "aria-describedby": describedBy,
        "aria-invalid": invalid || children.props["aria-invalid"] || undefined,
        invalid,
      })
    : children;

  return (
    <div
      className={cn(
        "flex flex-col",
        size === "sm" ? "gap-1" : "gap-2",
        className,
      )}
    >
      <label
        htmlFor={inputId}
        className={cn(
          "flex items-center gap-1 font-sans font-medium",
          controlLabelClass[size],
        )}
      >
        <span>{label}</span>
        {required ? (
          <span aria-hidden="true" className="text-accent">
            *
          </span>
        ) : null}
      </label>
      {enhancedChild}
      {helper && !error ? (
        <p
          id={helperId}
          className={cn(
            "font-sans font-medium opacity-[var(--pw-opacity-subtle)]",
            controlLabelClass[size],
          )}
        >
          {helper}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          className={cn(
            "font-sans font-medium text-state-error",
            controlLabelClass[size],
          )}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
