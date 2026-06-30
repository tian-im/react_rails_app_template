import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type MockupBrowserProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MockupBrowser({ className, children, ...rest }: MockupBrowserProps) {
  return (
    <div className={cn("mockup-browser", className)} {...rest}>
      {children}
    </div>
  );
}

type MockupBrowserToolbarProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MockupBrowserToolbar({
  className,
  children,
  ...rest
}: MockupBrowserToolbarProps) {
  return (
    <div className={cn("mockup-browser-toolbar", className)} {...rest}>
      {children}
    </div>
  );
}

MockupBrowser.Toolbar = MockupBrowserToolbar;

export default MockupBrowser;
