import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import type { ReactElement, ReactNode } from "react";

export type TooltipProps = {
  content: ReactNode;
  children: ReactElement;
  side?: "top" | "right" | "bottom" | "left";
  delayDuration?: number;
  shortcut?: string;
};

export function Tooltip({
  content,
  children,
  side = "top",
  delayDuration = 300,
  shortcut,
}: TooltipProps) {
  return (
    <TooltipPrimitive.Root delayDuration={delayDuration}>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          side={side}
          sideOffset={5}
          className="z-[var(--pw-z-toast)] max-w-xs rounded-tight border border-rule bg-foreground px-3 py-2 font-sans text-caption text-background shadow-overlay"
        >
          <div className="flex items-center gap-2">
            <span>{content}</span>
            {shortcut ? (
              <kbd className="rounded-tight border border-background/25 px-1.5 py-0.5 font-mono text-caption-sm">
                {shortcut}
              </kbd>
            ) : null}
          </div>
          <TooltipPrimitive.Arrow className="fill-foreground" />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}

export function TooltipProvider({ children }: { children: ReactNode }) {
  return (
    <TooltipPrimitive.Provider
      delayDuration={300}
      skipDelayDuration={100}
      disableHoverableContent
    >
      {children}
    </TooltipPrimitive.Provider>
  );
}
