import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import cn from "../../lib/cn";

type JoinProps = {
  vertical?: boolean;
  horizontal?: boolean;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Join({
  vertical,
  horizontal,
  className,
  children,
  ...rest
}: JoinProps) {
  const classes = cn(
    "join",
    vertical && "join-vertical",
    horizontal && "join-horizontal",
    className,
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

type JoinItemOwnProps = {
  className?: string;
  children?: ReactNode;
};

type JoinItemProps<T extends ElementType> = JoinItemOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof JoinItemOwnProps>;

function JoinItem<T extends ElementType = "div">({
  as,
  className,
  children,
  ...rest
}: JoinItemProps<T>) {
  const Component = as ?? "div";

  return (
    <Component className={cn("join-item", className)} {...rest}>
      {children}
    </Component>
  );
}

Join.Item = JoinItem;

export default Join;
