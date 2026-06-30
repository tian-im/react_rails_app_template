import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

type Hover3DProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Hover3D({ className, children, ...rest }: Hover3DProps) {
  return (
    <div className={cn("hover-3d", className)} {...rest}>
      {children}
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
    </div>
  );
}

export default Hover3D;
