"use client";

import * as React from "react";
import { GripVertical } from "lucide-react";
import {
  Group as ResizableGroup,
  Panel as ResizablePanelPrimitive,
  Separator as ResizableSeparator,
} from "react-resizable-panels";

import { cn } from "@/lib/utils";

function ResizablePanelGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof ResizableGroup>) {
  return (
    <ResizableGroup
      data-slot="resizable-panel-group"
      orientation={orientation}
      className={cn("flex size-full data-[orientation=vertical]:flex-col", className)}
      {...props}
    />
  );
}

function ResizablePanel({ ...props }: React.ComponentProps<typeof ResizablePanelPrimitive>) {
  return <ResizablePanelPrimitive data-slot="resizable-panel" {...props} />;
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizableSeparator> & {
  withHandle?: boolean;
}) {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div
        data-slot="resizable-handle"
        aria-hidden="true"
        className={cn(
          "relative flex w-px items-center justify-center bg-border transition-colors",
          className,
        )}>
        {withHandle && (
          <div className="z-10 flex h-4 w-3 items-center justify-center rounded-xs border border-border bg-card text-card-foreground">
            <GripVertical className="size-2.5 text-muted-foreground" aria-hidden="true" />
          </div>
        )}
      </div>
    );
  }

  return (
    <ResizableSeparator
      data-slot="resizable-handle"
      {...props}
      className={cn(
        "relative flex w-px items-center justify-center bg-border transition-colors hover:bg-ring/40 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring data-[orientation=vertical]:h-px data-[orientation=vertical]:w-full data-[orientation=vertical]:after:left-0 data-[orientation=vertical]:after:h-1 data-[orientation=vertical]:after:w-full data-[orientation=vertical]:after:translate-x-0 data-[orientation=vertical]:after:-translate-y-1/2 [&[data-orientation=vertical]>div]:rotate-90",
        className,
      )}>
      {withHandle && (
        <div className="z-10 flex h-4 w-3 items-center justify-center rounded-xs border border-border bg-card text-card-foreground">
          <GripVertical className="size-2.5 text-muted-foreground" />
        </div>
      )}
    </ResizableSeparator>
  );
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
