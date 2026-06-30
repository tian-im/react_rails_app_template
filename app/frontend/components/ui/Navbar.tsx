import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type NavbarProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Navbar({ className, children, ...rest }: NavbarProps) {
  return (
    <div className={cn("navbar", className)} {...rest}>
      {children}
    </div>
  );
}

type NavbarSectionProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function NavbarStart({ className, children, ...rest }: NavbarSectionProps) {
  return (
    <div className={cn("navbar-start", className)} {...rest}>
      {children}
    </div>
  );
}

function NavbarCenter({ className, children, ...rest }: NavbarSectionProps) {
  return (
    <div className={cn("navbar-center", className)} {...rest}>
      {children}
    </div>
  );
}

function NavbarEnd({ className, children, ...rest }: NavbarSectionProps) {
  return (
    <div className={cn("navbar-end", className)} {...rest}>
      {children}
    </div>
  );
}

Navbar.Start = NavbarStart;
Navbar.Center = NavbarCenter;
Navbar.End = NavbarEnd;

export default Navbar;
