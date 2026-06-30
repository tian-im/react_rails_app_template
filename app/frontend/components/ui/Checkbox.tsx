import { forwardRef, type ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type CheckboxColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

type CheckboxSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<CheckboxColor, string> = {
  neutral: "checkbox-neutral",
  primary: "checkbox-primary",
  secondary: "checkbox-secondary",
  accent: "checkbox-accent",
  info: "checkbox-info",
  success: "checkbox-success",
  warning: "checkbox-warning",
  error: "checkbox-error",
};

const sizeMap: Record<CheckboxSize, string> = {
  xs: "checkbox-xs",
  sm: "checkbox-sm",
  md: "checkbox-md",
  lg: "checkbox-lg",
  xl: "checkbox-xl",
};

type CheckboxProps = {
  color?: CheckboxColor;
  size?: CheckboxSize;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "size">;

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { color, size, className, ...rest },
  ref,
) {
  const classes = cn(
    "checkbox",
    color && colorMap[color],
    size && sizeMap[size],
    className,
  );

  return <input type="checkbox" className={classes} ref={ref} {...rest} />;
});

export default Checkbox;
