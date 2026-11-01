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
          "from-muted/20 to-muted/35 text-background border-foreground inset-shadow-foreground gap-2 rounded-md border bg-linear-to-b font-medium shadow-xs inset-shadow-xs dark:inset-shadow-white",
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
