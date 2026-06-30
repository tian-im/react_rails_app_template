import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

type ListProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"ul">;

function List({ className, children, ...rest }: ListProps) {
  return (
    <ul className={cn("list", className)} {...rest}>
      {children}
    </ul>
  );
}

type ListRowProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"li">;

function ListRow({ className, children, ...rest }: ListRowProps) {
  return (
    <li className={cn("list-row", className)} {...rest}>
      {children}
    </li>
  );
}

type ListColWrapProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function ListColWrap({ className, children, ...rest }: ListColWrapProps) {
  return (
    <div className={cn("list-col-wrap", className)} {...rest}>
      {children}
    </div>
  );
}

type ListColGrowProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function ListColGrow({ className, children, ...rest }: ListColGrowProps) {
  return (
    <div className={cn("list-col-grow", className)} {...rest}>
      {children}
    </div>
  );
}

List.Row = ListRow;
List.ColWrap = ListColWrap;
List.ColGrow = ListColGrow;

export default List;
