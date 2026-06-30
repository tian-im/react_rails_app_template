import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type CalendarProps = {
  className?: string;
  children?: React.ReactNode;
  variant?: "cally" | "react-day-picker" | "vc";
} & ComponentPropsWithoutRef<"div">;

function Calendar({ className, children, variant, ...rest }: CalendarProps) {
  return (
    <div className={cn(variant, className)} {...rest}>
      {children}
    </div>
  );
}

export default Calendar;
