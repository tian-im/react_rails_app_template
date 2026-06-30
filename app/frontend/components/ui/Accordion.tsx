import type { ComponentPropsWithoutRef } from "react";
import Collapse from "./Collapse";

type AccordionProps = {
  className?: string;
  children?: React.ReactNode;
  name: string;
  defaultChecked?: boolean;
  arrow?: boolean;
  plus?: boolean;
  open?: boolean;
  close?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Accordion({
  className,
  children,
  name,
  defaultChecked,
  arrow,
  plus,
  open,
  close,
  ...rest
}: AccordionProps) {
  return (
    <Collapse
      arrow={arrow}
      plus={plus}
      open={open}
      close={close}
      className={className}
      {...rest}
    >
      <input
        type="radio"
        name={name}
        defaultChecked={defaultChecked}
        autoComplete="off"
      />
      {children}
    </Collapse>
  );
}

Accordion.Title = Collapse.Title;
Accordion.Content = Collapse.Content;

export default Accordion;
