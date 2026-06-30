import type { ComponentPropsWithoutRef, ReactNode } from "react";
import cn from "../../lib/cn";

interface RadialProgressCSS extends React.CSSProperties {
  "--value": number;
  "--size"?: string;
  "--thickness"?: string;
}

type RadialProgressProps = {
  value: number;
  size?: string;
  thickness?: string;
  className?: string;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

export default function RadialProgress({
  value,
  size,
  thickness,
  className,
  children,
  ...rest
}: RadialProgressProps) {
  const cssVars: RadialProgressCSS = {
    "--value": value,
  };

  if (size) cssVars["--size"] = size;
  if (thickness) cssVars["--thickness"] = thickness;

  return (
    <div
      className={cn("radial-progress", className)}
      role="progressbar"
      aria-valuenow={value}
      style={cssVars}
      {...rest}
    >
      {children ?? `${String(value)}%`}
    </div>
  );
}
