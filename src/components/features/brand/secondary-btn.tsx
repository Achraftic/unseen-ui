import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface SecondaryButtonProps extends React.ComponentProps<typeof Button> {}

export const SecondaryButton = React.forwardRef<HTMLButtonElement, SecondaryButtonProps>(
  ({ className, variant = "secondary", size = "default", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "inset-shadow-sm inset-shadow-white dark:inset-shadow-foreground/15",
          "ring-1 ring-border hover:inset-ring-foreground hover:bg-secondary dark:ring-border",
          "active:scale-[0.98]",
          className,
        )}
        {...props}
      />
    );
  },
);

SecondaryButton.displayName = "SecondaryButton";

export const SecondaryBtn = SecondaryButton;
export type SecondaryBtnProps = SecondaryButtonProps;
export default SecondaryButton;
