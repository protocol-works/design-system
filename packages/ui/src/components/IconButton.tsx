import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { buttonClassNames, type ButtonVariant } from "./Button.js";
import type { ControlSize } from "../lib/controlSize.js";
import type { Surface } from "../lib/surface.js";

export type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "className" | "aria-label"
> & {
  "aria-label": string;
  children: ReactNode;
  variant?: ButtonVariant;
  surface?: Surface;
  size?: ControlSize;
  className?: string;
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      "aria-label": ariaLabel,
      children,
      variant = "ghost",
      surface = "light",
      size = "md",
      type = "button",
      className,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        aria-label={ariaLabel}
        className={buttonClassNames({
          variant,
          surface,
          size,
          iconOnly: true,
          className,
        })}
        {...rest}
      >
        {children}
      </button>
    );
  },
);
