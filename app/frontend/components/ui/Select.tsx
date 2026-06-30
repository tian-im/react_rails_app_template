import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type SelectColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";
type SelectSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<SelectColor, string> = {
  neutral: "select-neutral",
  primary: "select-primary",
  secondary: "select-secondary",
  accent: "select-accent",
  info: "select-info",
  success: "select-success",
  warning: "select-warning",
  error: "select-error",
};

const sizeMap: Record<SelectSize, string> = {
  xs: "select-xs",
  sm: "select-sm",
  md: "select-md",
  lg: "select-lg",
  xl: "select-xl",
};

type SelectProps = {
  color?: SelectColor;
  size?: SelectSize;
  ghost?: boolean;
  plain?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"select">, "size">;

export default function Select({
  color,
  size,
  ghost,
  plain,
  className,
  ...rest
}: SelectProps) {
  const classes = cn(
    !plain && "select",
    !plain && color && colorMap[color],
    !plain && size && sizeMap[size],
    !plain && ghost && "select-ghost",
    className,
  );

  return <select className={classes} {...rest} />;
}
