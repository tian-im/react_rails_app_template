import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type DiffProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"figure">;

function Diff({ className, children, ...rest }: DiffProps) {
  return (
    <figure className={cn("diff", className)} {...rest}>
      {children}
    </figure>
  );
}

type DiffItemProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function DiffItem1({ className, children, ...rest }: DiffItemProps) {
  return (
    <div className={cn("diff-item-1", className)} {...rest}>
      {children}
    </div>
  );
}

function DiffItem2({ className, children, ...rest }: DiffItemProps) {
  return (
    <div className={cn("diff-item-2", className)} {...rest}>
      {children}
    </div>
  );
}

type DiffResizerProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function DiffResizer({ className, children, ...rest }: DiffResizerProps) {
  return (
    <div className={cn("diff-resizer", className)} {...rest}>
      {children}
    </div>
  );
}

Diff.Item1 = DiffItem1;
Diff.Item2 = DiffItem2;
Diff.Resizer = DiffResizer;

export default Diff;
