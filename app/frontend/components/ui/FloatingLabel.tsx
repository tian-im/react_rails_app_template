import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type FloatingLabelProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"label">;

export default function FloatingLabel({
  className,
  children,
  ...rest
}: FloatingLabelProps) {
  return (
    <label className={cn("floating-label", className)} {...rest}>
      {children}
    </label>
  );
}
