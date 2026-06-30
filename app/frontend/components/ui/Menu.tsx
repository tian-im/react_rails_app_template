import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type MenuSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<MenuSize, string> = {
  xs: "menu-xs",
  sm: "menu-sm",
  md: "menu-md",
  lg: "menu-lg",
  xl: "menu-xl",
};

type MenuProps = {
  className?: string;
  children?: React.ReactNode;
  size?: MenuSize;
  horizontal?: boolean;
} & ComponentPropsWithoutRef<"ul">;

function Menu({ className, children, size, horizontal, ...rest }: MenuProps) {
  return (
    <ul
      className={cn(
        "menu",
        size && sizeMap[size],
        horizontal && "menu-horizontal",
        className,
      )}
      {...rest}
    >
      {children}
    </ul>
  );
}

type MenuTitleProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"li">;

function MenuTitle({ className, children, ...rest }: MenuTitleProps) {
  return (
    <li className={cn("menu-title", className)} {...rest}>
      {children}
    </li>
  );
}

type MenuItemProps = {
  className?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  active?: boolean;
  focus?: boolean;
} & ComponentPropsWithoutRef<"li">;

function MenuItem({
  className,
  children,
  disabled,
  active,
  focus,
  ...rest
}: MenuItemProps) {
  return (
    <li
      className={cn(
        disabled && "menu-disabled",
        active && "menu-active",
        focus && "menu-focus",
        className,
      )}
      {...rest}
    >
      {children}
    </li>
  );
}

type MenuDropdownProps = {
  className?: string;
  children?: React.ReactNode;
  show?: boolean;
} & ComponentPropsWithoutRef<"li">;

function MenuDropdown({
  className,
  children,
  show,
  ...rest
}: MenuDropdownProps) {
  return (
    <li
      className={cn("menu-dropdown", show && "menu-dropdown-show", className)}
      {...rest}
    >
      {children}
    </li>
  );
}

type MenuDropdownToggleProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"span">;

function MenuDropdownToggle({
  className,
  children,
  ...rest
}: MenuDropdownToggleProps) {
  return (
    <span className={cn("menu-dropdown-toggle", className)} {...rest}>
      {children}
    </span>
  );
}

Menu.Title = MenuTitle;
Menu.Item = MenuItem;
Menu.Dropdown = MenuDropdown;
Menu.DropdownToggle = MenuDropdownToggle;

export default Menu;
