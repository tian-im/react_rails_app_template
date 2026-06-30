import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

export type TooltipColor =
  "primary" | "secondary" | "accent" | "info" | "success" | "warning" | "error";

export type TooltipPosition = "top" | "bottom" | "left" | "right";

export type TooltipAlign = "start" | "center" | "end";

const positionMap: Record<TooltipPosition, string> = {
  top: "tooltip-top",
  bottom: "tooltip-bottom",
  left: "tooltip-left",
  right: "tooltip-right",
};

const alignMap: Record<TooltipAlign, string> = {
  start: "tooltip-start",
  center: "tooltip-center",
  end: "tooltip-end",
};

const colorMap: Record<TooltipColor, string> = {
  primary: "tooltip-primary",
  secondary: "tooltip-secondary",
  accent: "tooltip-accent",
  info: "tooltip-info",
  success: "tooltip-success",
  warning: "tooltip-warning",
  error: "tooltip-error",
};

type TooltipProps = {
  tip?: string;
  open?: boolean;
  position?: TooltipPosition;
  align?: TooltipAlign;
  color?: TooltipColor;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Tooltip({
  tip,
  open,
  position = "top",
  align,
  color,
  className,
  children,
  ...rest
}: TooltipProps) {
  const classes = cn(
    "tooltip",
    positionMap[position],
    align && alignMap[align],
    open && "tooltip-open",
    color && colorMap[color],
    className,
  );

  return (
    <div className={classes} data-tip={tip} {...rest}>
      {children}
    </div>
  );
}

type TooltipContentProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function TooltipContent({ className, children, ...rest }: TooltipContentProps) {
  return (
    <div className={cn("tooltip-content", className)} {...rest}>
      {children}
    </div>
  );
}

Tooltip.Content = TooltipContent;

export default Tooltip;
