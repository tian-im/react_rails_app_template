import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type ValidatorHintProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"p">;

function ValidatorHint({ className, children, ...rest }: ValidatorHintProps) {
  return (
    <p className={cn("validator-hint", className)} {...rest}>
      {children}
    </p>
  );
}

const Validator = { Hint: ValidatorHint };

export default Validator;
