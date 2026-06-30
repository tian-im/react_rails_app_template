import { forwardRef, type ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type RadioColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

type RadioSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<RadioColor, string> = {
  neutral: "radio-neutral",
  primary: "radio-primary",
  secondary: "radio-secondary",
  accent: "radio-accent",
  info: "radio-info",
  success: "radio-success",
  warning: "radio-warning",
  error: "radio-error",
};

const sizeMap: Record<RadioSize, string> = {
  xs: "radio-xs",
  sm: "radio-sm",
  md: "radio-md",
  lg: "radio-lg",
  xl: "radio-xl",
};

type RadioProps = {
  color?: RadioColor;
  size?: RadioSize;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "size">;

const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { color, size, className, ...rest },
  ref,
) {
  const classes = cn(
    "radio",
    color && colorMap[color],
    size && sizeMap[size],
    className,
  );

  return <input type="radio" className={classes} ref={ref} {...rest} />;
});

export default Radio;
