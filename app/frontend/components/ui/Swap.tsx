import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

type SwapProps = {
  rotate?: boolean;
  flip?: boolean;
  active?: boolean;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"label">;

function Swap({
  rotate,
  flip,
  active,
  className,
  children,
  ...rest
}: SwapProps) {
  const classes = cn(
    "swap",
    rotate && "swap-rotate",
    flip && "swap-flip",
    active && "swap-active",
    className,
  );

  return (
    <label className={classes} {...rest}>
      {children}
    </label>
  );
}

type SwapPartProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function SwapOn({ className, children, ...rest }: SwapPartProps) {
  return (
    <div className={cn("swap-on", className)} {...rest}>
      {children}
    </div>
  );
}

function SwapOff({ className, children, ...rest }: SwapPartProps) {
  return (
    <div className={cn("swap-off", className)} {...rest}>
      {children}
    </div>
  );
}

function SwapIndeterminate({ className, children, ...rest }: SwapPartProps) {
  return (
    <div className={cn("swap-indeterminate", className)} {...rest}>
      {children}
    </div>
  );
}

Swap.On = SwapOn;
Swap.Off = SwapOff;
Swap.Indeterminate = SwapIndeterminate;

export default Swap;
