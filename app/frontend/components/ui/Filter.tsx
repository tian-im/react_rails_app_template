import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

type FilterOwnProps = {
  className?: string;
  children?: ReactNode;
};

type FilterProps = FilterOwnProps &
  (
    | ({ as?: "form" } & ComponentPropsWithoutRef<"form">)
    | ({ as: "div" } & ComponentPropsWithoutRef<"div">)
  );

type FilterResetProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"button">;

function FilterReset({ className, children, ...rest }: FilterResetProps) {
  return (
    <button className={cn("filter-reset", className)} {...rest}>
      {children}
    </button>
  );
}

export default function Filter({
  className,
  children,
  as,
  ...rest
}: FilterProps) {
  const Component = as ?? "form";

  return (
    <Component
      className={cn("filter", className)}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </Component>
  );
}

Filter.Reset = FilterReset;
