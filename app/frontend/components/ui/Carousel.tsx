import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type CarouselSnap = "start" | "center" | "end";

const snapMap: Record<CarouselSnap, string> = {
  start: "carousel-start",
  center: "carousel-center",
  end: "carousel-end",
};

type CarouselProps = {
  className?: string;
  children?: React.ReactNode;
  snap?: CarouselSnap;
  horizontal?: boolean;
  vertical?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Carousel({
  className,
  children,
  snap,
  horizontal,
  vertical,
  ...rest
}: CarouselProps) {
  return (
    <div
      className={cn(
        "carousel",
        snap && snapMap[snap],
        horizontal && "carousel-horizontal",
        vertical && "carousel-vertical",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type CarouselItemProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function CarouselItem({ className, children, ...rest }: CarouselItemProps) {
  return (
    <div className={cn("carousel-item", className)} {...rest}>
      {children}
    </div>
  );
}

Carousel.Item = CarouselItem;

export default Carousel;
