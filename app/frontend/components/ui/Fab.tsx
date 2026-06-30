import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type FabProps = {
  className?: string;
  children?: React.ReactNode;
  flower?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Fab({ className, children, flower, ...rest }: FabProps) {
  return (
    <div className={cn("fab", flower && "fab-flower", className)} {...rest}>
      {children}
    </div>
  );
}

type FabSectionProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function FabClose({ className, children, ...rest }: FabSectionProps) {
  return (
    <div className={cn("fab-close", className)} {...rest}>
      {children}
    </div>
  );
}

function FabMainAction({ className, children, ...rest }: FabSectionProps) {
  return (
    <div className={cn("fab-main-action", className)} {...rest}>
      {children}
    </div>
  );
}

Fab.Close = FabClose;
Fab.MainAction = FabMainAction;

export default Fab;
