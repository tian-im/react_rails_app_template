import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type StatusColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

export type StatusSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<StatusColor, string> = {
  neutral: "status-neutral",
  primary: "status-primary",
  secondary: "status-secondary",
  accent: "status-accent",
  info: "status-info",
  success: "status-success",
  warning: "status-warning",
  error: "status-error",
};

const sizeMap: Record<StatusSize, string> = {
  xs: "status-xs",
  sm: "status-sm",
  md: "status-md",
  lg: "status-lg",
  xl: "status-xl",
};

type StatusProps = {
  color?: StatusColor;
  size?: StatusSize;
  className?: string;
} & ComponentPropsWithoutRef<"span">;

export default function Status({
  color,
  size,
  className,
  ...rest
}: StatusProps) {
  const classes = cn(
    "status",
    color && colorMap[color],
    size && sizeMap[size],
    className,
  );

  return <span className={classes} {...rest} />;
}
