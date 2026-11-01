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
          "inset-shadow-primary-foreground/80 dark:inset-shadow-primary-foreground/30 rounded-md inset-shadow-xs",
          "ring-primary ring-2",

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
