"use client";

import * as React from "react";
import { Home, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getBlockComponent } from "@/lib/block-components";
import { ThemeToggle } from "@/components/site";
import Link from "next/link";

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
      <div className="text-muted-foreground text-center text-sm">
        Component &quot;{name}&quot; could not be loaded.
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col gap-1">
      <div className="flex shrink-0 justify-end gap-1">
        <Button
          type="button"
          variant="toolbar"
          size="icon-sm"
          onClick={handleReload}
          disabled={isReloading}
          aria-busy={isReloading}
          aria-label="Reload component preview"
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
        <ThemeToggle />
        <Button
          type="button"
          variant="toolbar"
          size="icon-sm"
          aria-label="go to home page"
          title="Home">
          <Link href="/">
            <Home />
          </Link>
        </Button>
      </div>

      <div className="flex w-full flex-1 flex-col items-center justify-center">
        <Component key={reloadKey} />
      </div>
    </div>
  );
}
