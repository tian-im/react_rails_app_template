import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

export type StackAlign = "top" | "bottom" | "start" | "end";

const alignMap: Record<StackAlign, string> = {
  top: "stack-top",
  bottom: "stack-bottom",
  start: "stack-start",
  end: "stack-end",
};

type StackProps = {
  align?: StackAlign;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

export default function Stack({
  align = "bottom",
  className,
  children,
  ...rest
}: StackProps) {
  const classes = cn("stack", align !== "bottom" && alignMap[align], className);

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
