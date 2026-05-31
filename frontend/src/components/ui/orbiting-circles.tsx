import { cn } from "@/lib/utils";
import React from "react";

export interface OrbitingCirclesProps
  extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  radius?: number;
  path?: boolean;
  iconSize?: number;
  speed?: number;
}

export function OrbitingCircles({
  className,
  children,
  reverse,
  duration = 20,
  radius = 160,
  path = true,
  iconSize = 30,
  speed = 1,
  ...props
}: OrbitingCirclesProps) {
  const calculatedDuration = duration / speed;
  const count = React.Children.count(children);

  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle
            className="stroke-white/10 stroke-1"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}
      {React.Children.map(children, (child, index) => {
        const angle = (360 / count) * index;
        const delay = -(angle / 360) * calculatedDuration;
        const dir = reverse ? "reverse" : "normal";
        return (
          <div
            style={
              {
                "--radius": `${radius}px`,
                "--icon-size": `${iconSize}px`,
                animation: `orbit ${calculatedDuration}s linear ${delay}s infinite ${dir}`,
                left: "50%",
                top: "50%",
                width: `var(--icon-size)`,
                height: `var(--icon-size)`,
                marginLeft: `calc(var(--icon-size) / -2)`,
                marginTop: `calc(var(--icon-size) / -2)`,
              } as React.CSSProperties
            }
            className={cn(
              "absolute flex items-center justify-center rounded-full",
              className,
            )}
            {...props}
          >
            {child}
          </div>
        );
      })}
    </>
  );
}
