import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type DrawerProps = {
  className?: string;
  children?: React.ReactNode;
  end?: boolean;
  open?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Drawer({ className, children, end, open, ...rest }: DrawerProps) {
  return (
    <div
      className={cn(
        "drawer",
        end && "drawer-end",
        open && "drawer-open",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type DrawerToggleProps = {
  className?: string;
} & ComponentPropsWithoutRef<"input">;

function DrawerToggle({ className, ...rest }: DrawerToggleProps) {
  return (
    <input
      type="checkbox"
      className={cn("drawer-toggle", className)}
      {...rest}
    />
  );
}

type DrawerContentProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function DrawerContent({ className, children, ...rest }: DrawerContentProps) {
  return (
    <div className={cn("drawer-content", className)} {...rest}>
      {children}
    </div>
  );
}

type DrawerSideProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function DrawerSide({ className, children, ...rest }: DrawerSideProps) {
  return (
    <div className={cn("drawer-side", className)} {...rest}>
      {children}
    </div>
  );
}

type DrawerOverlayProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"label">;

function DrawerOverlay({ className, children, ...rest }: DrawerOverlayProps) {
  return (
    <label className={cn("drawer-overlay", className)} {...rest}>
      {children}
    </label>
  );
}

Drawer.Toggle = DrawerToggle;
Drawer.Content = DrawerContent;
Drawer.Side = DrawerSide;
Drawer.Overlay = DrawerOverlay;

export default Drawer;
