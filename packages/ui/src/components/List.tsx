import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn.js";

export type ListVariant = "unordered" | "ordered";
export type ListMarker = "default" | "none";

export type ListProps = {
  variant?: ListVariant;
  marker?: ListMarker;
  className?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLOListElement | HTMLUListElement>, "className">;

export function List({
  variant = "unordered",
  marker = "default",
  className,
  children,
  ...rest
}: ListProps) {
  const Tag: ElementType = variant === "ordered" ? "ol" : "ul";
  const markerClass =
    marker === "none"
      ? "list-none"
      : variant === "ordered"
        ? "list-decimal marker:text-foreground-muted"
        : "list-disc marker:text-foreground-muted";

  return (
    <Tag
      className={cn(
        "flex flex-col gap-2 pl-6 font-sans text-body",
        markerClass,
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export type ListItemProps = HTMLAttributes<HTMLLIElement>;

export function ListItem({ className, children, ...rest }: ListItemProps) {
  return (
    <li className={cn("pl-2", className)} {...rest}>
      {children}
    </li>
  );
}
