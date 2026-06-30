import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type FileInputColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";
type FileInputSize = "xs" | "sm" | "md" | "lg" | "xl";

const colorMap: Record<FileInputColor, string> = {
  neutral: "file-input-neutral",
  primary: "file-input-primary",
  secondary: "file-input-secondary",
  accent: "file-input-accent",
  info: "file-input-info",
  success: "file-input-success",
  warning: "file-input-warning",
  error: "file-input-error",
};

const sizeMap: Record<FileInputSize, string> = {
  xs: "file-input-xs",
  sm: "file-input-sm",
  md: "file-input-md",
  lg: "file-input-lg",
  xl: "file-input-xl",
};

type FileInputProps = {
  color?: FileInputColor;
  size?: FileInputSize;
  ghost?: boolean;
  plain?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "size">;

export default function FileInput({
  color,
  size,
  ghost,
  plain,
  className,
  ...rest
}: FileInputProps) {
  const classes = cn(
    !plain && "file-input",
    !plain && color && colorMap[color],
    !plain && size && sizeMap[size],
    !plain && ghost && "file-input-ghost",
    className,
  );

  return <input type="file" className={classes} {...rest} />;
}
