import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type NoteTone = "info" | "success" | "warning" | "error";

export type NoteProps = {
  tone?: NoteTone;
  title?: ReactNode;
  className?: string;
  children: ReactNode;
};

const toneVariable: Record<NoteTone, string> = {
  info: "var(--pw-color-info)",
  success: "var(--pw-color-success)",
  warning: "var(--pw-color-warning)",
  error: "var(--pw-color-error)",
};

export function Note({ tone = "info", title, className, children }: NoteProps) {
  const color = toneVariable[tone];
  return (
    <aside
      role="note"
      className={cn("border-l-thick px-5 py-4", className)}
      style={{
        borderLeftColor: color,
        background: `color-mix(in srgb, ${color} 6%, var(--pw-color-background))`,
      }}
    >
      {title ? (
        <div
          className="mb-1 font-sans text-caption font-medium uppercase tracking-caption"
          style={{ color }}
        >
          {title}
        </div>
      ) : null}
      <div className="font-sans text-body">{children}</div>
    </aside>
  );
}
