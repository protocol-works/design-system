import type { ComponentPropsWithoutRef, ElementType } from "react";

export type PolymorphicProps<
  T extends ElementType,
  OwnProps = Record<never, never>,
> = OwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof OwnProps | "as">;
