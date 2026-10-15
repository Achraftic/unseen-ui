"use client";

import * as React from "react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getBlockComponent } from "@/lib/block-components";

export function PreviewClientWrapper({ name }: { name: string }) {
  const [reloadKey, setReloadKey] = React.useState(0);
  const [isReloading, setIsReloading] = React.useState(false);
  const Component = getBlockComponent(name);

  const handleReload = () => {
    setIsReloading(true);
    setReloadKey((prev) => prev + 1);
    setTimeout(() => setIsReloading(false), 450);
  };

  if (!Component) {
    return (
      <div className="text-center text-muted-foreground text-xs">
        Component &quot;{name}&quot; could not be loaded.
      </div>
    );
  }

  return (
    <>
      <div className="fixed top-4 right-16 z-50">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          onClick={handleReload}
          disabled={isReloading}
          aria-busy={isReloading}
          aria-label="Reload component preview"
          className="size-9 rounded-full bg-background/80 shadow-none backdrop-blur-sm"
          title="Reload component">
          <RotateCw
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-300",
              isReloading && "animate-spin",
            )}
          />
          <span className="sr-only">Reload component</span>
        </Button>
      </div>
      <Component key={reloadKey} />
    </>
  );
}
