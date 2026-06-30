import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type BreadcrumbsProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Breadcrumbs({ className, children, ...rest }: BreadcrumbsProps) {
  return (
    <div className={cn("breadcrumbs", className)} {...rest}>
      {children}
    </div>
  );
}

export default Breadcrumbs;
