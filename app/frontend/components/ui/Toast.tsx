import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

export type ToastHorizontal = "start" | "center" | "end";

export type ToastVertical = "top" | "middle" | "bottom";

const horizMap: Record<ToastHorizontal, string> = {
  start: "toast-start",
  center: "toast-center",
  end: "toast-end",
};

const vertMap: Record<ToastVertical, string> = {
  top: "toast-top",
  middle: "toast-middle",
  bottom: "toast-bottom",
};

type ToastProps = {
  horizontal?: ToastHorizontal;
  vertical?: ToastVertical;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

export default function Toast({
  horizontal = "end",
  vertical = "bottom",
  className,
  children,
  ...rest
}: ToastProps) {
  const classes = cn(
    "toast",
    horizontal !== "end" && horizMap[horizontal],
    vertical !== "bottom" && vertMap[vertical],
    className,
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
