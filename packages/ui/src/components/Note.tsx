import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "./Button.js";
import { cn } from "../lib/cn.js";

export type NoteTone = "info" | "success" | "warning" | "error";

export type NoteProps = {
  tone?: NoteTone;
  title?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "title">;

const toneVariable: Record<NoteTone, string> = {
  info: "var(--pw-color-info)",
  success: "var(--pw-color-success)",
  warning: "var(--pw-color-warning)",
  error: "var(--pw-color-error)",
};

export function Note({
  tone = "info",
  title,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
  children,
  style,
  ...rest
}: NoteProps) {
  const color = toneVariable[tone];
  return (
    <aside
      role="note"
      className={cn("border-l-thick px-5 py-4", className)}
      style={{
        borderLeftColor: color,
        background: `color-mix(in srgb, ${color} 6%, var(--pw-color-background))`,
        ...style,
      }}
      {...rest}
    >
      {title ? (
        <div
          className="mb-1 font-sans text-caption font-medium uppercase tracking-caption"
          style={{ color }}
        >
          {title}
        </div>
      ) : null}
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 font-sans text-body">{children}</div>
        {action}
        {onDismiss ? (
          <Button
            variant="ghost"
            aria-label={dismissLabel}
            onClick={onDismiss}
            className="-my-2 px-3"
          >
            ×
          </Button>
        ) : null}
      </div>
    </aside>
  );
}
