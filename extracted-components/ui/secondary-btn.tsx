import * as React from "react";
import { Button, type ButtonProps } from "./button";
import { cn } from "@/lib/utils";

export interface SecondaryButtonProps extends ButtonProps {}

export const SecondaryButton = React.forwardRef<HTMLButtonElement, SecondaryButtonProps>(
  ({ className, variant = "secondary", size = "default", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700",
          "inset-shadow-sm inset-shadow-white/90 dark:inset-shadow-white/10",
          "ring-1 ring-zinc-200 dark:ring-zinc-700/80",
          "shadow-xs dark:shadow-sm",
          "transition-all duration-150 active:scale-[0.98]",
          className,
        )}
        {...props}
      />
    );
  },
);

SecondaryButton.displayName = "SecondaryButton";

export const SecondaryBtn = SecondaryButton;
export default SecondaryButton;
