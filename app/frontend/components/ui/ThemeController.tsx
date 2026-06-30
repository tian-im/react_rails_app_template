import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type ThemeControllerProps = {
  className?: string;
  type?: "checkbox" | "radio";
} & ComponentPropsWithoutRef<"input">;

function ThemeController({
  className,
  type = "checkbox",
  ...rest
}: ThemeControllerProps) {
  return (
    <input
      type={type}
      className={cn("theme-controller", className)}
      {...rest}
    />
  );
}

export default ThemeController;
