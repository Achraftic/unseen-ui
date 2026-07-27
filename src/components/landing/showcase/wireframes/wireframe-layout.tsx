import type * as React from "react";
import { cn } from "@/lib/utils";

interface WireframeLayoutProps {
  children: React.ReactNode;
  className?: string;
  bgClassName?: string;
  minHeight?: string;
}

export function WireframeLayout({
  children,
  className,
  bgClassName = "bg-muted/20 hover:bg-muted/30 border-border/60",
  minHeight = "min-h-[110px]",
}: WireframeLayoutProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-center overflow-hidden rounded-lg border p-3.5 transition-colors duration-200",
        minHeight,
        bgClassName,
        className,
      )}>
      {children}
    </div>
  );
}
