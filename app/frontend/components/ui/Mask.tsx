import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type MaskVariant =
  | "squircle"
  | "heart"
  | "hexagon"
  | "hexagon-2"
  | "decagon"
  | "pentagon"
  | "diamond"
  | "square"
  | "circle"
  | "star"
  | "star-2"
  | "triangle"
  | "triangle-2"
  | "triangle-3"
  | "triangle-4";

const maskMap: Record<MaskVariant, string> = {
  squircle: "mask mask-squircle",
  heart: "mask mask-heart",
  hexagon: "mask mask-hexagon",
  "hexagon-2": "mask mask-hexagon-2",
  decagon: "mask mask-decagon",
  pentagon: "mask mask-pentagon",
  diamond: "mask mask-diamond",
  square: "mask mask-square",
  circle: "mask mask-circle",
  star: "mask mask-star",
  "star-2": "mask mask-star-2",
  triangle: "mask mask-triangle",
  "triangle-2": "mask mask-triangle-2",
  "triangle-3": "mask mask-triangle-3",
  "triangle-4": "mask mask-triangle-4",
};

type MaskOwnProps = {
  variant: MaskVariant;
  half?: 1 | 2;
  className?: string;
};

type MaskProps = MaskOwnProps &
  (
    | ({ as?: "img" } & ComponentPropsWithoutRef<"img">)
    | ({ as: "div" } & ComponentPropsWithoutRef<"div">)
  );

export default function Mask({
  variant,
  half,
  className,
  as,
  ...rest
}: MaskProps) {
  const Component = as ?? "img";

  const classes = cn(
    maskMap[variant],
    half === 1 && "mask-half-1",
    half === 2 && "mask-half-2",
    className,
  );

  return <Component className={classes} {...rest} />;
}
