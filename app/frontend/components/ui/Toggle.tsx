import { forwardRef, type ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type ToggleColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

type ToggleSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<ToggleColor, string> = {
  neutral: "toggle-neutral",
  primary: "toggle-primary",
  secondary: "toggle-secondary",
  accent: "toggle-accent",
  info: "toggle-info",
  success: "toggle-success",
  warning: "toggle-warning",
  error: "toggle-error",
};

const sizeMap: Record<ToggleSize, string> = {
  xs: "toggle-xs",
  sm: "toggle-sm",
  md: "toggle-md",
  lg: "toggle-lg",
  xl: "toggle-xl",
};

type ToggleProps = {
  color?: ToggleColor;
  size?: ToggleSize;
  plain?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "size">;

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  { color, size, plain, className, ...rest },
  ref,
) {
  const classes = cn(
    !plain && "toggle",
    !plain && color && colorMap[color],
    !plain && size && sizeMap[size],
    className,
  );

  return <input type="checkbox" className={classes} ref={ref} {...rest} />;
});

export default Toggle;
