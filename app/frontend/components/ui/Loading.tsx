import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type LoadingVariant =
  "spinner" | "dots" | "ring" | "ball" | "bars" | "infinity";

export type LoadingSize = "xs" | "sm" | "md" | "lg" | "xl";

const variantMap: Record<LoadingVariant, string> = {
  spinner: "loading-spinner",
  dots: "loading-dots",
  ring: "loading-ring",
  ball: "loading-ball",
  bars: "loading-bars",
  infinity: "loading-infinity",
};

const sizeMap: Record<LoadingSize, string> = {
  xs: "loading-xs",
  sm: "loading-sm",
  md: "loading-md",
  lg: "loading-lg",
  xl: "loading-xl",
};

type LoadingProps = {
  variant?: LoadingVariant;
  size?: LoadingSize;
  className?: string;
} & ComponentPropsWithoutRef<"span">;

export default function Loading({
  variant = "spinner",
  size,
  className,
  ...rest
}: LoadingProps) {
  const classes = cn(
    "loading",
    variantMap[variant],
    size && sizeMap[size],
    className,
  );

  return <span className={classes} {...rest} />;
}
