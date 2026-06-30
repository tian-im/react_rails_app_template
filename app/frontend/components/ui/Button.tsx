import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type ButtonColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";
type ButtonStyle = "outline" | "dash" | "soft" | "ghost" | "link";
type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<ButtonColor, string> = {
  neutral: "btn-neutral",
  primary: "btn-primary",
  secondary: "btn-secondary",
  accent: "btn-accent",
  info: "btn-info",
  success: "btn-success",
  warning: "btn-warning",
  error: "btn-error",
};

const variantMap: Record<ButtonStyle, string> = {
  outline: "btn-outline",
  dash: "btn-dash",
  soft: "btn-soft",
  ghost: "btn-ghost",
  link: "btn-link",
};

const sizeMap: Record<ButtonSize, string> = {
  xs: "btn-xs",
  sm: "btn-sm",
  md: "btn-md",
  lg: "btn-lg",
  xl: "btn-xl",
};

type ButtonBaseProps = {
  color?: ButtonColor;
  variant?: ButtonStyle;
  size?: ButtonSize;
  wide?: boolean;
  block?: boolean;
  square?: boolean;
  circle?: boolean;
  active?: boolean;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
};

type ButtonProps = ButtonBaseProps &
  (
    | ({ as?: "button" } & ComponentPropsWithoutRef<"button">)
    | ({ as: "a" } & ComponentPropsWithoutRef<"a">)
  );

export default function Button({
  as,
  color,
  variant,
  size,
  wide,
  block,
  square,
  circle,
  active,
  loading,
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  const Component = as ?? "button";
  const isDisabled = disabled || loading;

  const classes = cn(
    "btn",
    color && colorMap[color],
    variant && variantMap[variant],
    size && sizeMap[size],
    wide && "btn-wide",
    block && "btn-block",
    square && "btn-square",
    circle && "btn-circle",
    active && "btn-active",
    isDisabled && "btn-disabled",
    className,
  );

  const linkProps =
    Component !== "button" && isDisabled
      ? {
          "aria-disabled": true as const,
          tabIndex: -1,
          role: "button" as const,
        }
      : {};

  return (
    <Component
      className={classes}
      disabled={Component === "button" && isDisabled ? true : undefined}
      {...linkProps}
      {...(rest as Record<string, unknown>)}
    >
      {loading && <span className="loading loading-spinner" />}
      {children}
    </Component>
  );
}
