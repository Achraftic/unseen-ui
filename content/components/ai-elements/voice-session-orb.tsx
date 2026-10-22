/**
 * @title "Voice Session Orb"
 * @description "Minimalist audio AI session interface with pulsating visualizer waves, live speech transcript, and interruption controls."
 */
"use client";

import * as React from "react";
import { Mic, MicOff, Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function VoiceSessionOrb() {
  const [isMuted, setIsMuted] = React.useState(false);
  const [sessionState, setSessionState] = React.useState<"listening" | "speaking">("speaking");

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="flex flex-col items-center space-y-6 text-center">
        {/* Status Badge */}
        <Badge variant="secondary" className="gap-1.5 text-xs text-foreground">
          <span className="size-1.5 rounded-full bg-foreground animate-ping" />
          {sessionState === "speaking" ? "AI Speaking" : "Listening..."}
        </Badge>

        {/* Pulsing Voice Orb Visualizer */}
        <div className="relative flex size-28 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-muted/60 animate-ping opacity-40 duration-1000" />
          <div className="absolute inset-2 rounded-full bg-muted/80 animate-pulse duration-700" />
          <div className="relative flex size-16 items-center justify-center rounded-full bg-foreground text-background">
            <Volume2 className="size-6 animate-pulse" />
          </div>
        </div>

        {/* Live Audio Transcript Preview */}
        <div className="max-w-sm rounded-2xl bg-muted/30 p-3 text-xs leading-relaxed text-muted-foreground">
          &ldquo;I have analyzed your component architecture and prepared the draft for review.&rdquo;
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="size-9 rounded-full"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff className="size-4" /> : <Mic className="size-4" />}
          </Button>

          <Button
            variant="default"
            size="sm"
            onClick={() => setSessionState(sessionState === "speaking" ? "listening" : "speaking")}
            className="h-9 gap-1.5 rounded-full px-4 text-xs"
          >
            <Square className="size-3.5 fill-current" />
            <span>Interrupt</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
