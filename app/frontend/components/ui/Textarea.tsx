import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type TextareaColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";
type TextareaSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<TextareaColor, string> = {
  neutral: "textarea-neutral",
  primary: "textarea-primary",
  secondary: "textarea-secondary",
  accent: "textarea-accent",
  info: "textarea-info",
  success: "textarea-success",
  warning: "textarea-warning",
  error: "textarea-error",
};

const sizeMap: Record<TextareaSize, string> = {
  xs: "textarea-xs",
  sm: "textarea-sm",
  md: "textarea-md",
  lg: "textarea-lg",
  xl: "textarea-xl",
};

type TextareaProps = {
  color?: TextareaColor;
  size?: TextareaSize;
  ghost?: boolean;
  plain?: boolean;
  className?: string;
} & ComponentPropsWithoutRef<"textarea">;

export default function Textarea({
  color,
  size,
  ghost,
  plain,
  className,
  ...rest
}: TextareaProps) {
  const classes = cn(
    !plain && "textarea",
    !plain && color && colorMap[color],
    !plain && size && sizeMap[size],
    !plain && ghost && "textarea-ghost",
    className,
  );

  return <textarea className={classes} {...rest} />;
}
