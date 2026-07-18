import type { ReactNode } from "react";
import { Heading } from "./typography/Heading.js";
import { cn } from "../lib/cn.js";

export type EmptyStateProps = {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "grid min-h-40 place-items-center rounded-tight border border-dashed border-rule bg-background p-panel text-center",
        className,
      )}
    >
      <div className="grid max-w-sm justify-items-center gap-2">
        {icon ? <div className="text-foreground-subtle">{icon}</div> : null}
        <Heading level={3}>{title}</Heading>
        {description ? (
          <p className="font-sans text-body text-foreground-muted">
            {description}
          </p>
        ) : null}
        {action ? <div className="mt-2">{action}</div> : null}
      </div>
    </div>
  );
}
