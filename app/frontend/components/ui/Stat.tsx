import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type StatsProps = {
  className?: string;
  children?: React.ReactNode;
  vertical?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Stats({ className, children, vertical, ...rest }: StatsProps) {
  return (
    <div
      className={cn("stats", vertical && "stats-vertical", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

type StatProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function Stat({ className, children, ...rest }: StatProps) {
  return (
    <div className={cn("stat", className)} {...rest}>
      {children}
    </div>
  );
}

type StatTitleProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function StatTitle({ className, children, ...rest }: StatTitleProps) {
  return (
    <div className={cn("stat-title", className)} {...rest}>
      {children}
    </div>
  );
}

type StatValueProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function StatValue({ className, children, ...rest }: StatValueProps) {
  return (
    <div className={cn("stat-value", className)} {...rest}>
      {children}
    </div>
  );
}

type StatDescProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function StatDesc({ className, children, ...rest }: StatDescProps) {
  return (
    <div className={cn("stat-desc", className)} {...rest}>
      {children}
    </div>
  );
}

type StatFigureProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function StatFigure({ className, children, ...rest }: StatFigureProps) {
  return (
    <div className={cn("stat-figure", className)} {...rest}>
      {children}
    </div>
  );
}

type StatActionsProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function StatActions({ className, children, ...rest }: StatActionsProps) {
  return (
    <div className={cn("stat-actions", className)} {...rest}>
      {children}
    </div>
  );
}

Stats.Title = StatTitle;
Stats.Value = StatValue;
Stats.Desc = StatDesc;
Stats.Figure = StatFigure;
Stats.Actions = StatActions;
Stats.Stat = Stat;

export default Stats;
