import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type CardSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeMap: Record<CardSize, string> = {
  xs: "card-xs",
  sm: "card-sm",
  md: "card-md",
  lg: "card-lg",
  xl: "card-xl",
};

type CardProps = {
  className?: string;
  children?: React.ReactNode;
  size?: CardSize;
  border?: boolean;
  dash?: boolean;
  side?: boolean;
  imageFull?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Card({
  className,
  children,
  size,
  border,
  dash,
  side,
  imageFull,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "card",
        size && sizeMap[size],
        border && "card-border",
        dash && "card-dash",
        side && "card-side",
        imageFull && "image-full",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type CardBodyProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function CardBody({ className, children, ...rest }: CardBodyProps) {
  return (
    <div className={cn("card-body", className)} {...rest}>
      {children}
    </div>
  );
}

type CardTitleProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function CardTitle({ className, children, ...rest }: CardTitleProps) {
  return (
    <div className={cn("card-title", className)} {...rest}>
      {children}
    </div>
  );
}

type CardActionsProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function CardActions({ className, children, ...rest }: CardActionsProps) {
  return (
    <div className={cn("card-actions", className)} {...rest}>
      {children}
    </div>
  );
}

Card.Body = CardBody;
Card.Title = CardTitle;
Card.Actions = CardActions;

export default Card;
