"use client";

import * as React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSound } from "@/components/features/feedback/sound-provider";
import { cn } from "@/lib/utils";

export function SoundToggle() {
  const { enabled, toggleSound } = useSound();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="size-8 rounded-sm" aria-hidden="true" />;
  }

  return (
    <Button
      variant="toolbar"
      size="icon-sm"
      data-sound="none"
      onClick={toggleSound}
      title={enabled ? "Mute sounds" : "Enable sounds"}
      aria-label={enabled ? "Mute sounds" : "Enable sounds"}
      aria-pressed={enabled}
      className={cn(
        "relative transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96]",
        !enabled && "text-muted-foreground hover:text-foreground",
      )}>
      <Volume2
        aria-hidden="true"
        className={cn(
          "size-4 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
          enabled ? "scale-100 opacity-100" : "scale-75 opacity-0",
        )}
      />
      <VolumeX
        aria-hidden="true"
        className={cn(
          "absolute size-4 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
          enabled ? "scale-75 opacity-0" : "scale-100 opacity-100",
        )}
      />
    </Button>
  );
}
