import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type ChatBubbleColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "error";

const bubbleColorMap: Record<ChatBubbleColor, string> = {
  neutral: "chat-bubble-neutral",
  primary: "chat-bubble-primary",
  secondary: "chat-bubble-secondary",
  accent: "chat-bubble-accent",
  info: "chat-bubble-info",
  success: "chat-bubble-success",
  warning: "chat-bubble-warning",
  error: "chat-bubble-error",
};

type ChatPlacement = "start" | "end";

type ChatProps = {
  className?: string;
  children?: React.ReactNode;
  placement?: ChatPlacement;
} & ComponentPropsWithoutRef<"div">;

function Chat({ className, children, placement, ...rest }: ChatProps) {
  return (
    <div
      className={cn(
        "chat",
        placement === "start" && "chat-start",
        placement === "end" && "chat-end",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type ChatImageProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function ChatImage({ className, children, ...rest }: ChatImageProps) {
  return (
    <div className={cn("chat-image", className)} {...rest}>
      {children}
    </div>
  );
}

type ChatHeaderProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function ChatHeader({ className, children, ...rest }: ChatHeaderProps) {
  return (
    <div className={cn("chat-header", className)} {...rest}>
      {children}
    </div>
  );
}

type ChatFooterProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function ChatFooter({ className, children, ...rest }: ChatFooterProps) {
  return (
    <div className={cn("chat-footer", className)} {...rest}>
      {children}
    </div>
  );
}

type ChatBubbleProps = {
  className?: string;
  children?: React.ReactNode;
  color?: ChatBubbleColor;
} & ComponentPropsWithoutRef<"div">;

function ChatBubble({ className, children, color, ...rest }: ChatBubbleProps) {
  return (
    <div
      className={cn("chat-bubble", color && bubbleColorMap[color], className)}
      {...rest}
    >
      {children}
    </div>
  );
}

Chat.Image = ChatImage;
Chat.Header = ChatHeader;
Chat.Footer = ChatFooter;
Chat.Bubble = ChatBubble;

export default Chat;
