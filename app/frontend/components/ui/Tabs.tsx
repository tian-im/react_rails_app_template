import type { ComponentPropsWithoutRef } from "react";
import cn from "../../lib/cn";

type TabsVariant = "box" | "border" | "lift";
type TabsSize = "xs" | "sm" | "md" | "lg" | "xl";

const variantMap: Record<TabsVariant, string> = {
  box: "tabs-box",
  border: "tabs-border",
  lift: "tabs-lift",
};

const sizeMap: Record<TabsSize, string> = {
  xs: "tabs-xs",
  sm: "tabs-sm",
  md: "tabs-md",
  lg: "tabs-lg",
  xl: "tabs-xl",
};

type TabsProps = {
  className?: string;
  children?: React.ReactNode;
  variant?: TabsVariant;
  size?: TabsSize;
  bottom?: boolean;
} & ComponentPropsWithoutRef<"div">;

function Tabs({
  className,
  children,
  variant,
  size,
  bottom,
  ...rest
}: TabsProps) {
  return (
    <div
      className={cn(
        "tabs",
        variant && variantMap[variant],
        size && sizeMap[size],
        bottom && "tabs-bottom",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type TabProps = {
  className?: string;
  children?: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
} & ComponentPropsWithoutRef<"button">;

function Tab({ className, children, active, disabled, ...rest }: TabProps) {
  return (
    <button
      type="button"
      role="tab"
      disabled={disabled}
      className={cn(
        "tab",
        active && "tab-active",
        disabled && "tab-disabled",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

type TabContentProps = {
  className?: string;
  children?: React.ReactNode;
} & ComponentPropsWithoutRef<"div">;

function TabContent({ className, children, ...rest }: TabContentProps) {
  return (
    <div className={cn("tab-content", className)} {...rest}>
      {children}
    </div>
  );
}

Tabs.Tab = Tab;
Tabs.Content = TabContent;

export default Tabs;
