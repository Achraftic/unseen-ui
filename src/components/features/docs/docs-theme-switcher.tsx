"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSound } from "@/components/features/feedback/sound-provider";
import { cn } from "@/lib/utils";

export function DocsThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const { enabled, toggleSound } = useSound();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div aria-hidden="true" className="h-8 w-28" />;
  }

  return (
    <div className="control-track inline-flex h-8 items-center">
      <Tabs value={theme ?? "system"} onValueChange={setTheme}>
        <TabsList
          aria-label="Color theme"
          className="h-6! rounded-none! bg-transparent! p-0! shadow-none! inset-shadow-none! outline-none!">
          <TabsTrigger
            value="light"
            aria-label="Light theme"
            title="Light"
            className="size-6 flex-none p-0! shadow-none">
            <Sun className="size-3" aria-hidden="true" />
          </TabsTrigger>
          <TabsTrigger
            value="dark"
            aria-label="Dark theme"
            title="Dark"
            className="size-6 flex-none p-0 shadow-none">
            <Moon className="size-3" aria-hidden="true" />
          </TabsTrigger>
          <TabsTrigger
            value="system"
            aria-label="System theme"
            title="System"
            className="size-6 flex-none p-0 shadow-none">
            <Monitor className="size-3" aria-hidden="true" />
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="bg-border/70 mx-1 h-3.5 w-px shrink-0" aria-hidden="true" />

      <Button
        variant="ghost"
        size="icon-xs"
        data-sound="none"
        onClick={toggleSound}
        aria-label={enabled ? "Mute sounds" : "Enable sounds"}
        aria-pressed={enabled}
        title={enabled ? "Mute sounds" : "Enable sounds"}
        className={cn(
          "relative size-6 flex-none rounded-sm p-0 shadow-none transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.95]",
          enabled
            ? "text-foreground hover:bg-background/60 dark:hover:bg-accent-strong/50"
            : "text-muted-foreground hover:text-foreground hover:bg-transparent",
        )}>
        <Volume2
          aria-hidden="true"
          className={cn(
            "size-3 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
            enabled ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        />
        <VolumeX
          aria-hidden="true"
          className={cn(
            "absolute size-3 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
            enabled ? "scale-75 opacity-0" : "scale-100 opacity-100",
          )}
        />
      </Button>
    </div>
  );
}
