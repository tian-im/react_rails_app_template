import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type MockupPhoneProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MockupPhone({ className, children, ...rest }: MockupPhoneProps) {
  return (
    <div className={cn("mockup-phone", className)} {...rest}>
      {children}
    </div>
  );
}

type MockupPhoneCameraProps = {
  className?: string;
} & ComponentPropsWithoutRef<"div">;

function MockupPhoneCamera({ className, ...rest }: MockupPhoneCameraProps) {
  return <div className={cn("mockup-phone-camera", className)} {...rest} />;
}

type MockupPhoneDisplayProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function MockupPhoneDisplay({
  className,
  children,
  ...rest
}: MockupPhoneDisplayProps) {
  return (
    <div className={cn("mockup-phone-display", className)} {...rest}>
      {children}
    </div>
  );
}

MockupPhone.Camera = MockupPhoneCamera;
MockupPhone.Display = MockupPhoneDisplay;

export default MockupPhone;
