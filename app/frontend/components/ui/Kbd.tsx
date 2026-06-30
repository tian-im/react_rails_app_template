import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

export type KbdSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<KbdSize, string> = {
  xs: "kbd-xs",
  sm: "kbd-sm",
  md: "kbd-md",
  lg: "kbd-lg",
  xl: "kbd-xl",
};

type KbdProps = {
  size?: KbdSize;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"kbd">;

export default function Kbd({ size, className, children, ...rest }: KbdProps) {
  const classes = cn("kbd", size && sizeMap[size], className);

  return (
    <kbd className={classes} {...rest}>
      {children}
    </kbd>
  );
}
