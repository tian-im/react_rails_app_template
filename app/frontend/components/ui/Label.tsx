import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type LabelProps = {
  className?: string;
  children?: React.ReactNode;
} & (
  | ({ as?: "span" } & ComponentPropsWithoutRef<"span">)
  | ({ as: "p" } & ComponentPropsWithoutRef<"p">)
  | ({ as: "label" } & ComponentPropsWithoutRef<"label">)
  | ({ as: "div" } & ComponentPropsWithoutRef<"div">)
);

export default function Label({
  as,
  className,
  children,
  ...rest
}: LabelProps) {
  const Component = as ?? "span";

  return (
    <Component
      className={cn("label", className)}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </Component>
  );
}
