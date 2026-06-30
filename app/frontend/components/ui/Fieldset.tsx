import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";
import Label from "./Label";

type FieldsetProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"fieldset">;

function Fieldset({ className, children, ...rest }: FieldsetProps) {
  return (
    <fieldset className={cn("fieldset", className)} {...rest}>
      {children}
    </fieldset>
  );
}

type LegendProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"legend">;

function Legend({ className, children, ...rest }: LegendProps) {
  return (
    <legend className={cn("fieldset-legend", className)} {...rest}>
      {children}
    </legend>
  );
}

type FieldsetLabelProps = {
  className?: string;
  children?: React.ReactNode;
} & (
  | ({ as?: "p" } & ComponentPropsWithoutRef<"p">)
  | ({ as: "label" } & ComponentPropsWithoutRef<"label">)
);

function FieldsetLabel({
  as,
  className,
  children,
  ...rest
}: FieldsetLabelProps) {
  return (
    <Label
      as={as ?? "p"}
      className={className}
      children={children}
      {...(rest as Record<string, unknown>)}
    />
  );
}

Legend.displayName = "Fieldset.Legend";
FieldsetLabel.displayName = "Fieldset.Label";

Fieldset.Legend = Legend;
Fieldset.Label = FieldsetLabel;

export default Fieldset;
