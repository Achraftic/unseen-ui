import type * as React from "react";
import { cn } from "@/lib/utils";

function DocsH1({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "from-foreground via-foreground to-foreground/70 max-w-md bg-linear-to-b bg-clip-text text-2xl tracking-tight text-transparent text-shadow-2xs sm:max-w-xl sm:text-4xl sm:leading-tight md:text-3xl",
        className,
      )}
      {...props}
    />
  );
}

export { DocsH1 };
