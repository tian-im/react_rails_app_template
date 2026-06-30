import {
  Children,
  isValidElement,
  cloneElement,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import cn from "../../lib/cn";

type IndicatorProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Indicator({ className, children, ...rest }: IndicatorProps) {
  return (
    <div className={cn("indicator", className)} {...rest}>
      {children}
    </div>
  );
}

export type IndicatorHorizontal = "start" | "center" | "end";

export type IndicatorVertical = "top" | "middle" | "bottom";

const horizMap: Record<IndicatorHorizontal, string> = {
  start: "indicator-start",
  center: "indicator-center",
  end: "indicator-end",
};

const vertMap: Record<IndicatorVertical, string> = {
  top: "indicator-top",
  middle: "indicator-middle",
  bottom: "indicator-bottom",
};

type IndicatorItemProps = {
  horizontal?: IndicatorHorizontal;
  vertical?: IndicatorVertical;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"span">;

function IndicatorItem({
  horizontal = "end",
  vertical = "top",
  className,
  children,
  ...rest
}: IndicatorItemProps) {
  const classes = cn(
    "indicator-item",
    horizontal !== "end" && horizMap[horizontal],
    vertical !== "top" && vertMap[vertical],
    className,
  );

  const childArray = Children.toArray(children);
  if (childArray.length === 1 && isValidElement(childArray[0])) {
    return cloneElement(childArray[0], {
      ...rest,
      className: cn(
        classes,
        (childArray[0].props as Record<string, unknown>).className as string,
      ),
    } as Record<string, unknown>);
  }

  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}

Indicator.Item = IndicatorItem;

export default Indicator;
