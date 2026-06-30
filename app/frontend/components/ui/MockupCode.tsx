import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type MockupCodeProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MockupCode({ className, children, ...rest }: MockupCodeProps) {
  return (
    <div className={cn("mockup-code", className)} {...rest}>
      {children}
    </div>
  );
}

type MockupCodeLineProps = {
  prefix?: string;
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"pre">;

function MockupCodeLine({
  prefix,
  className,
  children,
  ...rest
}: MockupCodeLineProps) {
  return (
    <pre data-prefix={prefix} className={className} {...rest}>
      <code>{children}</code>
    </pre>
  );
}

MockupCode.Line = MockupCodeLine;

export default MockupCode;
