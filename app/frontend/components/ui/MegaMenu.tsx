import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type MegaMenuSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<MegaMenuSize, string> = {
  xs: "megamenu-xs",
  sm: "megamenu-sm",
  md: "megamenu-md",
  lg: "megamenu-lg",
  xl: "megamenu-xl",
};

type MegaMenuProps = {
  size?: MegaMenuSize;
  wide?: boolean;
  full?: boolean;
  vertical?: boolean;
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MegaMenu({
  size,
  wide,
  full,
  vertical,
  className,
  children,
  ...rest
}: MegaMenuProps) {
  return (
    <div
      className={cn(
        "megamenu",
        size && sizeMap[size],
        wide && "megamenu-wide",
        full && "megamenu-full",
        vertical && "megamenu-vertical",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type MegaMenuActiveProps = {
  className?: string;
} & ComponentPropsWithoutRef<"span">;

function MegaMenuActive({ className, ...rest }: MegaMenuActiveProps) {
  return <span className={cn("megamenu-active", className)} {...rest} />;
}

type MegaMenuTabProps = {
  target: string;
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"button">;

function MegaMenuTab({
  target,
  className,
  children,
  ...rest
}: MegaMenuTabProps) {
  return (
    <button popoverTarget={target} className={className} {...rest}>
      {children}
    </button>
  );
}

type MegaMenuPanelProps = {
  id: string;
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MegaMenuPanel({
  id,
  className,
  children,
  ...rest
}: MegaMenuPanelProps) {
  return (
    <div id={id} popover="auto" className={className} {...rest}>
      {children}
    </div>
  );
}

MegaMenu.Active = MegaMenuActive;
MegaMenu.Tab = MegaMenuTab;
MegaMenu.Panel = MegaMenuPanel;

export default MegaMenu;
