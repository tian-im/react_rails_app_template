import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

export type AuraVariant =
  "dual" | "rainbow" | "holo" | "gold" | "silver" | "glow";

export type AuraSize = "xs" | "sm" | "md" | "lg" | "xl";

const variantMap: Record<AuraVariant, string> = {
  dual: "aura-dual",
  rainbow: "aura-rainbow",
  holo: "aura-holo",
  gold: "aura-gold",
  silver: "aura-silver",
  glow: "aura-glow",
};

const sizeMap: Record<AuraSize, string> = {
  xs: "aura-xs",
  sm: "aura-sm",
  md: "aura-md",
  lg: "aura-lg",
  xl: "aura-xl",
};

type AuraProps = {
  variant?: AuraVariant;
  size?: AuraSize;
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

export default function Aura({
  variant,
  size,
  className,
  children,
  ...rest
}: AuraProps) {
  const classes = cn(
    "aura",
    variant && variantMap[variant],
    size && sizeMap[size],
    className,
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
