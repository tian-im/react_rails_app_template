import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type HoverGalleryProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"figure">;

function HoverGallery({ className, children, ...rest }: HoverGalleryProps) {
  return (
    <figure className={cn("hover-gallery", className)} {...rest}>
      {children}
    </figure>
  );
}

export default HoverGallery;
