import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type HeroProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Hero({ className, children, ...rest }: HeroProps) {
  return (
    <div className={cn("hero", className)} {...rest}>
      {children}
    </div>
  );
}

type HeroContentProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function HeroContent({ className, children, ...rest }: HeroContentProps) {
  return (
    <div className={cn("hero-content", className)} {...rest}>
      {children}
    </div>
  );
}

type HeroOverlayProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function HeroOverlay({ className, children, ...rest }: HeroOverlayProps) {
  return (
    <div className={cn("hero-overlay", className)} {...rest}>
      {children}
    </div>
  );
}

Hero.Content = HeroContent;
Hero.Overlay = HeroOverlay;

export default Hero;
