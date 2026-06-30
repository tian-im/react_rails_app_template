import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type FooterProps = {
  className?: string;
  children?: React.ReactNode;
  center?: boolean;
  horizontal?: boolean;
  vertical?: boolean;
} & ComponentPropsWithoutRef<"footer">;

function Footer({
  className,
  children,
  center,
  horizontal,
  vertical,
  ...rest
}: FooterProps) {
  return (
    <footer
      className={cn(
        "footer",
        center && "footer-center",
        horizontal && "footer-horizontal",
        vertical && "footer-vertical",
        className,
      )}
      {...rest}
    >
      {children}
    </footer>
  );
}

type FooterTitleProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"h6">;

function FooterTitle({ className, children, ...rest }: FooterTitleProps) {
  return (
    <h6 className={cn("footer-title", className)} {...rest}>
      {children}
    </h6>
  );
}

Footer.Title = FooterTitle;

export default Footer;
