import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

export type DividerColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

export type DividerPlacement = "start" | "end";

const colorMap: Record<DividerColor, string> = {
  neutral: "divider-neutral",
  primary: "divider-primary",
  secondary: "divider-secondary",
  accent: "divider-accent",
  info: "divider-info",
  success: "divider-success",
  warning: "divider-warning",
  error: "divider-error",
};

const placementMap: Record<DividerPlacement, string> = {
  start: "divider-start",
  end: "divider-end",
};

type DividerProps = {
  color?: DividerColor;
  horizontal?: boolean;
  placement?: DividerPlacement;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

export default function Divider({
  color,
  horizontal,
  placement,
  className,
  children,
  ...rest
}: DividerProps) {
  const classes = cn(
    "divider",
    color && colorMap[color],
    horizontal && "divider-horizontal",
    placement && placementMap[placement],
    className,
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
