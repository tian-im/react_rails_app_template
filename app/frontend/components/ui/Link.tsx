import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type LinkColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

const colorMap: Record<LinkColor, string> = {
  neutral: "link-neutral",
  primary: "link-primary",
  secondary: "link-secondary",
  accent: "link-accent",
  info: "link-info",
  success: "link-success",
  warning: "link-warning",
  error: "link-error",
};

export type LinkProps = {
  color?: LinkColor;
  hover?: boolean;
  className?: string;
  children?: React.ReactNode;
} & (
  | ({ as?: "a" } & ComponentPropsWithoutRef<"a">)
  | ({ as: "button" } & ComponentPropsWithoutRef<"button">)
  | ({ as: "span" } & ComponentPropsWithoutRef<"span">)
);

export default function Link({
  as,
  color,
  hover,
  className,
  children,
  ...rest
}: LinkProps) {
  const Component = as ?? "a";

  const buttonProps = Component === "button" ? { type: "button" as const } : {};

  const classes = cn(
    "link",
    color && colorMap[color],
    hover && "link-hover",
    className,
  );

  return (
    <Component
      className={classes}
      {...buttonProps}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </Component>
  );
}
