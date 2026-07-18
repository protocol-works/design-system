import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn.js";

export type DividerProps = {
  orientation?: "horizontal" | "vertical";
  weight?: "hairline" | "thick";
} & HTMLAttributes<HTMLHRElement>;

export function Divider({
  orientation = "horizontal",
  weight = "hairline",
  className,
  style,
  ...rest
}: DividerProps) {
  const vertical = orientation === "vertical";
  const sizeProperty = vertical ? "borderLeftWidth" : "borderTopWidth";

  return (
    <hr
      aria-orientation={orientation}
      className={cn(
        "border-0 border-rule",
        vertical ? "h-full self-stretch" : "w-full",
        className,
      )}
      style={{
        [sizeProperty]:
          weight === "thick"
            ? "var(--pw-border-thick)"
            : "var(--pw-border-hairline)",
        borderStyle: "solid",
        ...style,
      }}
      {...rest}
    />
  );
}
