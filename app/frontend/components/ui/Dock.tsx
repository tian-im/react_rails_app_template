import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type DockSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<DockSize, string> = {
  xs: "dock-xs",
  sm: "dock-sm",
  md: "dock-md",
  lg: "dock-lg",
  xl: "dock-xl",
};

type DockProps = {
  size?: DockSize;
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Dock({ size, className, children, ...rest }: DockProps) {
  return (
    <div className={cn("dock", size && sizeMap[size], className)} {...rest}>
      {children}
    </div>
  );
}

type DockLabelProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"span">;

function DockLabel({ className, children, ...rest }: DockLabelProps) {
  return (
    <span className={cn("dock-label", className)} {...rest}>
      {children}
    </span>
  );
}

type DockItemProps = {
  className?: string;
  children?: React.ReactNode;
  active?: boolean;
} & ComponentPropsWithoutRef<"button">;

function DockItem({ className, children, active, ...rest }: DockItemProps) {
  return (
    <button className={cn(active && "dock-active", className)} {...rest}>
      {children}
    </button>
  );
}

Dock.Label = DockLabel;
Dock.Item = DockItem;

export default Dock;
