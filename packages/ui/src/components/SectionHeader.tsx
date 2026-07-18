import type { HTMLAttributes, ReactNode } from "react";
import { Cluster } from "./Cluster.js";
import { Heading } from "./typography/Heading.js";

export type SectionHeaderProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> & {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

export function SectionHeader({
  title,
  description,
  action,
  className,
  ...rest
}: SectionHeaderProps) {
  return (
    <Cluster
      align="start"
      justify="between"
      wrap={false}
      className={className}
      {...rest}
    >
      <div className="min-w-0">
        <Heading level={3}>{title}</Heading>
        {description ? (
          <p className="mt-1 font-sans text-body text-foreground-muted">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </Cluster>
  );
}
