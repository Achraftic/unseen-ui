import * as React from "react";
import { Button, type ButtonProps } from "./button";
import { cn } from "@/lib/utils";

export interface PrimaryButtonProps extends ButtonProps {}

export const PrimaryButton = React.forwardRef<HTMLButtonElement, PrimaryButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800",
          "inset-shadow-sm inset-shadow-white/35",
          "ring-1 ring-blue-500/80",
          "shadow-blue-600/20 shadow-md active:shadow-xs",
          "transition-all duration-150 active:scale-[0.98]",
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
