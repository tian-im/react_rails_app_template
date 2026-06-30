import type { ComponentPropsWithoutRef } from "react";
import Join from "./Join";

type PaginationProps = {
  className?: string;
  children?: React.ReactNode;
  vertical?: boolean;
  horizontal?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Pagination({
  className,
  children,
  vertical,
  horizontal,
  ...rest
}: PaginationProps) {
  return (
    <Join
      vertical={vertical}
      horizontal={horizontal}
      className={className}
      {...rest}
    >
      {children}
    </Join>
  );
}

export default Pagination;
