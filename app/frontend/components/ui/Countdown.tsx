import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import cn from "../../lib/cn";

type CountdownProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"span">;

function Countdown({ className, children, ...rest }: CountdownProps) {
  return (
    <span className={cn("countdown", className)} {...rest}>
      {children}
    </span>
  );
}

interface CountdownItemCSS extends React.CSSProperties {
  "--value": number;
  "--digits"?: number;
}

type CountdownItemProps = {
  value: number;
  digits?: 2 | 3;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"span">;

const CountdownItem = forwardRef<HTMLSpanElement, CountdownItemProps>(
  function CountdownItem({ value, digits, className, children, ...rest }, ref) {
    const cssVars: CountdownItemCSS = {
      "--value": value,
    };

    if (digits) cssVars["--digits"] = digits;

    return (
      <span
        className={className}
        style={cssVars}
        aria-live="polite"
        aria-label={String(value)}
        ref={ref}
        {...rest}
      >
        {children ?? value}
      </span>
    );
  },
);

CountdownItem.displayName = "Countdown.Item";

Countdown.Item = CountdownItem;

export default Countdown;
