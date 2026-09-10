import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PrimaryButtonProps extends React.ComponentProps<typeof Button> {}

export const PrimaryButton = React.forwardRef<HTMLButtonElement, PrimaryButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "text-shadow-md text-shadow-primary-foreground/6",
          "inset-shadow-primary-foreground/60 inset-shadow-sm dark:inset-shadow-primary-foreground/30",
          "ring-1 ring-primary/80",
          "shadow-xl dark:shadow-md",
          className,
        )}
        {...props}
      />
    );
  },
);

PrimaryButton.displayName = "PrimaryButton";

export const PrimaryBtn = PrimaryButton;
export default PrimaryButton;
