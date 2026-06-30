import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type BadgeColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

export type BadgeSize = "xs" | "sm" | "md" | "lg" | "xl";

export type BadgeVariant = "outline" | "dash" | "soft" | "ghost";

const colorMap: Record<BadgeColor, string> = {
  neutral: "badge-neutral",
  primary: "badge-primary",
  secondary: "badge-secondary",
  accent: "badge-accent",
  info: "badge-info",
  success: "badge-success",
  warning: "badge-warning",
  error: "badge-error",
};

const sizeMap: Record<BadgeSize, string> = {
  xs: "badge-xs",
  sm: "badge-sm",
  md: "badge-md",
  lg: "badge-lg",
  xl: "badge-xl",
};

const variantMap: Record<BadgeVariant, string> = {
  outline: "badge-outline",
  dash: "badge-dash",
  soft: "badge-soft",
  ghost: "badge-ghost",
};

type BadgeOwnProps = {
  color?: BadgeColor;
  size?: BadgeSize;
  variant?: BadgeVariant;
  className?: string;
  children?: React.ReactNode;
};

type BadgeProps = BadgeOwnProps &
  (
    | ({ as?: "span" } & ComponentPropsWithoutRef<"span">)
    | ({ as: "div" } & ComponentPropsWithoutRef<"div">)
    | ({ as: "a" } & ComponentPropsWithoutRef<"a">)
  );

export default function Badge({
  color,
  size,
  variant,
  className,
  children,
  as,
  ...rest
}: BadgeProps) {
  const Component = as ?? "span";

  const classes = cn(
    "badge",
    color && colorMap[color],
    size && sizeMap[size],
    variant && variantMap[variant],
    className,
  );

  return (
    <Component className={classes} {...(rest as Record<string, unknown>)}>
      {children}
    </Component>
  );
}
