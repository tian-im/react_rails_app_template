import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

type SkeletonOwnProps = {
  text?: boolean;
  className?: string;
  children?: ReactNode;
};

type SkeletonProps = SkeletonOwnProps &
  (
    | ({ as?: "div" } & ComponentPropsWithoutRef<"div">)
    | ({ as: "span" } & ComponentPropsWithoutRef<"span">)
  );

export default function Skeleton({
  text,
  className,
  children,
  as,
  ...rest
}: SkeletonProps) {
  const Component = as ?? "div";

  const classes = cn("skeleton", text && "skeleton-text", className);

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
