import {
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn.js";

export type FieldControlProps = {
  id?: string;
  "aria-describedby"?: string;
  invalid?: boolean;
};

export type FieldProps = {
  label: ReactNode;
  helper?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  className?: string;
  children: ReactElement<FieldControlProps>;
};

export function Field({
  label,
  helper,
  error,
  required = false,
  className,
  children,
}: FieldProps) {
  const reactId = useId();
  const inputId = children.props.id ?? `${reactId}-input`;
  const helperId = helper ? `${reactId}-helper` : undefined;
  const errorId = error ? `${reactId}-error` : undefined;
  const describedBy =
    [errorId, helperId].filter(Boolean).join(" ") || undefined;

  const enhancedChild = isValidElement<FieldControlProps>(children)
    ? cloneElement(children, {
        id: inputId,
        "aria-describedby": describedBy,
        invalid: Boolean(error) || children.props.invalid,
      })
    : children;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={inputId}
        className="flex items-center gap-1 font-sans text-caption font-medium uppercase tracking-caption"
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
          className="font-sans text-caption font-medium uppercase tracking-caption opacity-[var(--pw-opacity-subtle)]"
        >
          {helper}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          className="font-sans text-caption font-medium uppercase tracking-caption text-state-error"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
