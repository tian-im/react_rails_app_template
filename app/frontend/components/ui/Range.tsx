import { forwardRef, type ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type RangeColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

type RangeSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<RangeColor, string> = {
  neutral: "range-neutral",
  primary: "range-primary",
  secondary: "range-secondary",
  accent: "range-accent",
  info: "range-info",
  success: "range-success",
  warning: "range-warning",
  error: "range-error",
};

const sizeMap: Record<RangeSize, string> = {
  xs: "range-xs",
  sm: "range-sm",
  md: "range-md",
  lg: "range-lg",
  xl: "range-xl",
};

type RangeProps = {
  color?: RangeColor;
  size?: RangeSize;
  vertical?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "size">;

const Range = forwardRef<HTMLInputElement, RangeProps>(function Range(
  { color, size, vertical, className, ...rest },
  ref,
) {
  const classes = cn(
    "range",
    color && colorMap[color],
    size && sizeMap[size],
    vertical && "range-vertical",
    className,
  );

  return <input type="range" className={classes} ref={ref} {...rest} />;
});

export default Range;
