import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type TimelineProps = {
  className?: string;
  children?: React.ReactNode;
  vertical?: boolean;
  snapIcon?: boolean;
  compact?: boolean;
} & ComponentPropsWithoutRef<"ul">;

function Timeline({
  className,
  children,
  vertical,
  snapIcon,
  compact,
  ...rest
}: TimelineProps) {
  return (
    <ul
      className={cn(
        "timeline",
        vertical && "timeline-vertical",
        snapIcon && "timeline-snap-icon",
        compact && "timeline-compact",
        className,
      )}
      {...rest}
    >
      {children}
    </ul>
  );
}

type TimelineItemProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"li">;

function TimelineItem({ className, children, ...rest }: TimelineItemProps) {
  return (
    <li className={cn(className)} {...rest}>
      {children}
    </li>
  );
}

type TimelineSideProps = {
  className?: string;
  children?: React.ReactNode;
  box?: boolean;
} & ComponentPropsWithoutRef<"div">;

function TimelineStart({
  className,
  children,
  box,
  ...rest
}: TimelineSideProps) {
  return (
    <div
      className={cn("timeline-start", box && "timeline-box", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

function TimelineEnd({ className, children, box, ...rest }: TimelineSideProps) {
  return (
    <div
      className={cn("timeline-end", box && "timeline-box", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

type TimelineMiddleProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function TimelineMiddle({ className, children, ...rest }: TimelineMiddleProps) {
  return (
    <div className={cn("timeline-middle", className)} {...rest}>
      {children}
    </div>
  );
}

Timeline.Item = TimelineItem;
Timeline.Start = TimelineStart;
Timeline.Middle = TimelineMiddle;
Timeline.End = TimelineEnd;

export default Timeline;
