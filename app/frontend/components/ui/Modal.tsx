import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type ModalProps = {
  className?: string;
  children?: React.ReactNode;
  open?: boolean;
  top?: boolean;
  middle?: boolean;
  bottom?: boolean;
  start?: boolean;
  end?: boolean;
} & ComponentPropsWithoutRef<"dialog">;

function Modal({
  className,
  children,
  open,
  top,
  middle,
  bottom,
  start,
  end,
  ...rest
}: ModalProps) {
  return (
    <dialog
      className={cn(
        "modal",
        open && "modal-open",
        top && "modal-top",
        middle && "modal-middle",
        bottom && "modal-bottom",
        start && "modal-start",
        end && "modal-end",
        className,
      )}
      {...rest}
    >
      {children}
    </dialog>
  );
}

type ModalBoxProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function ModalBox({ className, children, ...rest }: ModalBoxProps) {
  return (
    <div className={cn("modal-box", className)} {...rest}>
      {children}
    </div>
  );
}

type ModalActionProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function ModalAction({ className, children, ...rest }: ModalActionProps) {
  return (
    <div className={cn("modal-action", className)} {...rest}>
      {children}
    </div>
  );
}

type ModalBackdropProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"form">;

function ModalBackdrop({ className, children, ...rest }: ModalBackdropProps) {
  return (
    <form method="dialog" className={cn("modal-backdrop", className)} {...rest}>
      {children}
    </form>
  );
}

Modal.Box = ModalBox;
Modal.Action = ModalAction;
Modal.Backdrop = ModalBackdrop;

export default Modal;
