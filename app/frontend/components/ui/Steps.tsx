import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type StepColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

const colorMap: Record<StepColor, string> = {
  neutral: "step-neutral",
  primary: "step-primary",
  secondary: "step-secondary",
  accent: "step-accent",
  info: "step-info",
  success: "step-success",
  warning: "step-warning",
  error: "step-error",
};

type StepsProps = {
  className?: string;
  children?: React.ReactNode;
  horizontal?: boolean;
  vertical?: boolean;
} & ComponentPropsWithoutRef<"ul">;

function Steps({
  className,
  children,
  horizontal,
  vertical,
  ...rest
}: StepsProps) {
  return (
    <ul
      className={cn(
        "steps",
        vertical && "steps-vertical",
        horizontal && "steps-horizontal",
        className,
      )}
      {...rest}
    >
      {children}
    </ul>
  );
}

type StepItemProps = {
  className?: string;
  children?: React.ReactNode;
  color?: StepColor;
  "data-content"?: string;
} & ComponentPropsWithoutRef<"li">;

function StepItem({ className, children, color, ...rest }: StepItemProps) {
  return (
    <li className={cn("step", color && colorMap[color], className)} {...rest}>
      {children}
    </li>
  );
}

type StepIconProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"span">;

function StepIcon({ className, children, ...rest }: StepIconProps) {
  return (
    <span className={cn("step-icon", className)} {...rest}>
      {children}
    </span>
  );
}

Steps.Item = StepItem;
Steps.Icon = StepIcon;

export default Steps;
