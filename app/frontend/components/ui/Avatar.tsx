import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

type AvatarProps = {
  online?: boolean;
  offline?: boolean;
  placeholder?: boolean;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Avatar({
  online,
  offline,
  placeholder,
  className,
  children,
  ...rest
}: AvatarProps) {
  const classes = cn(
    "avatar",
    online && "avatar-online",
    offline && "avatar-offline",
    placeholder && "avatar-placeholder",
    className,
  );

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

type AvatarGroupProps = {
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

function AvatarGroup({ className, children, ...rest }: AvatarGroupProps) {
  return (
    <div className={cn("avatar-group", className)} {...rest}>
      {children}
    </div>
  );
}

Avatar.Group = AvatarGroup;

export default Avatar;
