import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type CollapseProps = {
  className?: string;
  children?: React.ReactNode;
  arrow?: boolean;
  plus?: boolean;
  open?: boolean;
  close?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Collapse({
  className,
  children,
  arrow,
  plus,
  open,
  close,
  ...rest
}: CollapseProps) {
  return (
    <div
      className={cn(
        "collapse",
        arrow && "collapse-arrow",
        plus && "collapse-plus",
        open && "collapse-open",
        close && "collapse-close",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type CollapseTitleProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function CollapseTitle({ className, children, ...rest }: CollapseTitleProps) {
  return (
    <div className={cn("collapse-title", className)} {...rest}>
      {children}
    </div>
  );
}

type CollapseContentProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function CollapseContent({
  className,
  children,
  ...rest
}: CollapseContentProps) {
  return (
    <div className={cn("collapse-content", className)} {...rest}>
      {children}
    </div>
  );
}

Collapse.Title = CollapseTitle;
Collapse.Content = CollapseContent;

export default Collapse;
