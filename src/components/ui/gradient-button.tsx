import type * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface GradientButtonProps extends React.ComponentProps<typeof Button> {
  children: React.ReactNode;
}

export function GradientButton({ children, className, ...props }: GradientButtonProps) {
  return (
    <Button
      className={cn(
        "relative overflow-hidden font-medium transition-all duration-300",
        "bg-gradient-to-tr from-accent/90 via-primary to-accent/70 text-primary-foreground",
        "shadow-md shadow-primary/20 hover:from-accent hover:to-accent/90 hover:shadow-md hover:shadow-primary/30",
        "ring-1 ring-primary/30 active:scale-[0.98]",
        className,
      )}
      {...props}>
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      <span className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-full rotate-6 bg-primary-foreground/30 blur-md" />
    </Button>
  );
}
