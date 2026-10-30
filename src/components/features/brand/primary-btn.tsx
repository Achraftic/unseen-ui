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
          "inset-shadow-primary-foreground/60 dark:inset-shadow-primary-foreground/30 inset-shadow-sm",
          "ring-primary/90 ring-1",

          className,
        )}
        {...props}
      />
    );
  },
);

PrimaryButton.displayName = "PrimaryButton";

export const PrimaryBtn = PrimaryButton;
export type PrimaryBtnProps = PrimaryButtonProps;
export default PrimaryButton;
