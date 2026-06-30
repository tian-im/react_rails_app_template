import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import cn from "../../lib/cn";

type TableSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<TableSize, string> = {
  xs: "table-xs",
  sm: "table-sm",
  md: "table-md",
  lg: "table-lg",
  xl: "table-xl",
};

type TableProps = {
  size?: TableSize;
  zebra?: boolean;
  pinRows?: boolean;
  pinCols?: boolean;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"table">;

const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { size, zebra, pinRows, pinCols, className, children, ...rest },
  ref,
) {
  const classes = cn(
    "table",
    size && sizeMap[size],
    zebra && "table-zebra",
    pinRows && "table-pin-rows",
    pinCols && "table-pin-cols",
    className,
  );

  return (
    <table className={classes} ref={ref} {...rest}>
      {children}
    </table>
  );
});

export default Table;
