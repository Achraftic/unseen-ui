import * as React from "react";
import { cn } from "@/lib/utils";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    return (
      // biome-ignore lint/a11y/noLabelWithoutControl: Base forwardRef primitive for form labels
      <label
        ref={ref}
        className={cn(
          "select-none font-medium text-sm text-zinc-900 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-zinc-200",
          className,
        )}
        {...props}
      />
    );
  },
);

Label.displayName = "Label";
