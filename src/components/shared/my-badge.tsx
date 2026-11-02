import type React from "react";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/cn";

type MyBadgeProps = React.ComponentProps<typeof Badge>;

export default function MyBadge({ children, variant = "info", className, ...props }: MyBadgeProps) {
  const shadow =
    variant === "success"
      ? "inset-shadow-xs inset-shadow-success-subtle-foreground/13 dark:inset-shadow-success-subtle-foreground/40"
      : variant === "warning"
        ? "inset-shadow-xs inset-shadow-warning-subtle-foreground/13 dark:inset-shadow-warning-subtle-foreground/40"
        : "inset-shadow-xs inset-shadow-info-subtle-foreground/13 dark:inset-shadow-info-subtle-foreground/40";

  return (
    <Badge variant={variant} {...props} className={cn(shadow, className)}>
      {children}
    </Badge>
  );
}
