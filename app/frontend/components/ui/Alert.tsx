import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

export type AlertColor = "info" | "success" | "warning" | "error";

export type AlertVariant = "outline" | "dash" | "soft";

const colorMap: Record<AlertColor, string> = {
  info: "alert-info",
  success: "alert-success",
  warning: "alert-warning",
  error: "alert-error",
};

const variantMap: Record<AlertVariant, string> = {
  outline: "alert-outline",
  dash: "alert-dash",
  soft: "alert-soft",
};

type AlertProps = {
  color?: AlertColor;
  variant?: AlertVariant;
  vertical?: boolean;
  horizontal?: boolean;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

export default function Alert({
  color,
  variant,
  vertical,
  horizontal,
  className,
  children,
  ...rest
}: AlertProps) {
  const classes = cn(
    "alert",
    color && colorMap[color],
    variant && variantMap[variant],
    vertical && "alert-vertical",
    horizontal && "alert-horizontal",
    className,
  );

  return (
    <div role="alert" className={classes} {...rest}>
      {children}
    </div>
  );
}
