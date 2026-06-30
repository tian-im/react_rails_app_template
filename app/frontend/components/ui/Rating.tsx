import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import cn from "../../lib/cn";

type RatingSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<RatingSize, string> = {
  xs: "rating-xs",
  sm: "rating-sm",
  md: "rating-md",
  lg: "rating-lg",
  xl: "rating-xl",
};

type RatingProps = {
  size?: RatingSize;
  ratingHalf?: boolean;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

type RatingItemMask = "star" | "star-2" | "heart";

const maskMap: Record<RatingItemMask, string> = {
  star: "mask mask-star",
  "star-2": "mask mask-star-2",
  heart: "mask mask-heart",
};

type RatingItemProps = {
  hidden?: boolean;
  variant?: RatingItemMask;
  half?: 1 | 2;
  className?: string;
} & ComponentPropsWithoutRef<"input">;

const RatingItem = forwardRef<HTMLInputElement, RatingItemProps>(
  function RatingItem(
    { hidden, variant = "star", half, className, ...rest },
    ref,
  ) {
    const classes = cn(
      hidden && "rating-hidden",
      !hidden && maskMap[variant],
      !hidden && half === 1 && "mask-half-1",
      !hidden && half === 2 && "mask-half-2",
      className,
    );

    return <input type="radio" className={classes} ref={ref} {...rest} />;
  },
);

const Rating = Object.assign(
  forwardRef<HTMLDivElement, RatingProps>(function Rating(
    { size, ratingHalf, className, children, ...rest },
    ref,
  ) {
    const classes = cn(
      "rating",
      size && sizeMap[size],
      ratingHalf && "rating-half",
      className,
    );

    return (
      <div className={classes} ref={ref} {...rest}>
        {children}
      </div>
    );
  }),
  { Item: RatingItem },
);

Rating.displayName = "Rating";

export default Rating;
