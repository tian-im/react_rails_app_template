import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type OtpColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

export type OtpSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<OtpColor, string> = {
  neutral: "otp-neutral",
  primary: "otp-primary",
  secondary: "otp-secondary",
  accent: "otp-accent",
  info: "otp-info",
  success: "otp-success",
  warning: "otp-warning",
  error: "otp-error",
};

const sizeMap: Record<OtpSize, string> = {
  xs: "otp-xs",
  sm: "otp-sm",
  md: "otp-md",
  lg: "otp-lg",
  xl: "otp-xl",
};

type OtpProps = {
  length?: number;
  joined?: boolean;
  color?: OtpColor;
  size?: OtpSize;
  className?: string;
  "data-testid"?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "size" | "color" | "children">;

export default function Otp({
  length = 4,
  joined,
  color,
  size,
  className,
  "data-testid": testId,
  ...rest
}: OtpProps) {
  return (
    <label
      data-testid={testId}
      className={cn(
        "otp",
        joined && "otp-joined",
        color && colorMap[color],
        size && sizeMap[size],
        className,
      )}
    >
      {Array.from({ length }).map((_, i) => (
        <span key={i} />
      ))}
      <input
        type="text"
        autoComplete="one-time-code"
        inputMode="numeric"
        maxLength={length}
        pattern={`[0-9]{${String(length)}}`}
        required
        {...rest}
      />
    </label>
  );
}
