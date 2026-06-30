import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type InputColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";
type InputSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<InputColor, string> = {
  neutral: "input-neutral",
  primary: "input-primary",
  secondary: "input-secondary",
  accent: "input-accent",
  info: "input-info",
  success: "input-success",
  warning: "input-warning",
  error: "input-error",
};

const sizeMap: Record<InputSize, string> = {
  xs: "input-xs",
  sm: "input-sm",
  md: "input-md",
  lg: "input-lg",
  xl: "input-xl",
};

type InputProps = {
  color?: InputColor;
  size?: InputSize;
  ghost?: boolean;
  plain?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "size">;

export default function Input({
  color,
  size,
  ghost,
  plain,
  className,
  ...rest
}: InputProps) {
  const classes = cn(
    !plain && "input",
    !plain && color && colorMap[color],
    !plain && size && sizeMap[size],
    !plain && ghost && "input-ghost",
    className,
  );

  return <input className={classes} {...rest} />;
}
