export type ControlSize = "sm" | "md";

export const controlHeightClass: Record<ControlSize, string> = {
  sm: "min-h-control-compact",
  md: "min-h-control-default",
};

export const controlLabelClass: Record<ControlSize, string> = {
  sm: "text-signal",
  md: "text-caption uppercase tracking-caption",
};
