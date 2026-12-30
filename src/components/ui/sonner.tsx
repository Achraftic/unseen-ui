"use client";

import { useTheme } from "next-themes";
import { Check, CircleX, Info, Loader2, TriangleAlert } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <Check className="text-foreground size-3.5 shrink-0" aria-hidden="true" />,
        info: <Info className="text-muted-foreground size-3.5 shrink-0" aria-hidden="true" />,
        warning: (
          <TriangleAlert className="text-muted-foreground size-3.5 shrink-0" aria-hidden="true" />
        ),
        error: <CircleX className="text-foreground size-3.5 shrink-0" aria-hidden="true" />,
        loading: (
          <Loader2
            className="text-muted-foreground size-3.5 shrink-0 animate-spin"
            aria-hidden="true"
          />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--card)",
          "--normal-text": "var(--foreground)",
          "--normal-border": "transparent",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
}

export { Toaster };
