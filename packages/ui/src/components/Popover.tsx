import * as PopoverPrimitive from "@radix-ui/react-popover";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/cn.js";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;

export type PopoverContentProps = ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Content
> & {
  className?: string;
  portalContainer?: HTMLElement | null;
  showArrow?: boolean;
};

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  function PopoverContent(
    {
      children,
      className,
      portalContainer,
      showArrow = false,
      sideOffset = 4,
      collisionPadding = 8,
      style,
      ...rest
    },
    ref,
  ) {
    return (
      <PopoverPrimitive.Portal container={portalContainer ?? undefined}>
        <PopoverPrimitive.Content
          ref={ref}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
          className={cn(
            "max-h-[var(--radix-popover-content-available-height)] max-w-[var(--radix-popover-content-available-width)] rounded-tight border border-rule bg-background p-4 text-foreground shadow-overlay outline-none",
            className,
          )}
          style={{ zIndex: "var(--pw-z-overlay)", ...style }}
          {...rest}
        >
          {children}
          {showArrow ? (
            <PopoverPrimitive.Arrow className="fill-background stroke-rule" />
          ) : null}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    );
  },
);
