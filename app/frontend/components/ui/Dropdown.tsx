import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type DropdownProps = {
  className?: string;
  children?: React.ReactNode;
  start?: boolean;
  center?: boolean;
  end?: boolean;
  top?: boolean;
  bottom?: boolean;
  left?: boolean;
  right?: boolean;
  hover?: boolean;
  open?: boolean;
  close?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Dropdown({
  className,
  children,
  start,
  center,
  end,
  top,
  bottom,
  left,
  right,
  hover,
  open,
  close,
  ...rest
}: DropdownProps) {
  return (
    <div
      className={cn(
        "dropdown",
        start && "dropdown-start",
        center && "dropdown-center",
        end && "dropdown-end",
        top && "dropdown-top",
        bottom && "dropdown-bottom",
        left && "dropdown-left",
        right && "dropdown-right",
        hover && "dropdown-hover",
        open && "dropdown-open",
        close && "dropdown-close",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type DropdownContentProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function DropdownContent({
  className,
  children,
  ...rest
}: DropdownContentProps) {
  return (
    <div className={cn("dropdown-content", className)} {...rest}>
      {children}
    </div>
  );
}

Dropdown.Content = DropdownContent;

export default Dropdown;
