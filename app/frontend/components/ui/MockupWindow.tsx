import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type MockupWindowProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MockupWindow({ className, children, ...rest }: MockupWindowProps) {
  return (
    <div className={cn("mockup-window", className)} {...rest}>
      {children}
    </div>
  );
}

export default MockupWindow;
