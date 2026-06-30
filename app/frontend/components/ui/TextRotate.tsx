import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type TextRotateProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"span">;

function TextRotate({ className, children, ...rest }: TextRotateProps) {
  return (
    <span className={cn("text-rotate", className)} {...rest}>
      {children}
    </span>
  );
}

export default TextRotate;
