import { forwardRef, type ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type ProgressColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

const colorMap: Record<ProgressColor, string> = {
  neutral: "progress-neutral",
  primary: "progress-primary",
  secondary: "progress-secondary",
  accent: "progress-accent",
  info: "progress-info",
  success: "progress-success",
  warning: "progress-warning",
  error: "progress-error",
};

type ProgressProps = {
  color?: ProgressColor;
  className?: string;
} & ComponentPropsWithoutRef<"progress">;

const Progress = forwardRef<HTMLProgressElement, ProgressProps>(
  function Progress({ color, className, ...rest }, ref) {
    const classes = cn("progress", color && colorMap[color], className);

    return <progress className={classes} ref={ref} {...rest} />;
  },
);

export default Progress;
