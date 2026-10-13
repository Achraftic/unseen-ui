import * as React from "react";
import { Bea, Juno, Nova, Otto, Pip, Rex } from "@/components/dotmates";

export interface DotmatesUsagePreviewProps {
  activeTab: string;
}

export function DotmatesUsagePreview({ activeTab }: DotmatesUsagePreviewProps) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl bg-muted/20 p-6 lg:col-span-5">
      {activeTab === "basic" && (
        <div className="flex items-center gap-3.5">
          <div className="transition-transform duration-200 hover:scale-105">
            <Pip size={52} animated title="Pip Profile" />
          </div>
          <div className="space-y-0.5 text-left">
            <span className="font-medium text-foreground text-sm">Pip</span>
            <p className="text-muted-foreground text-xs">Explorer</p>
          </div>
        </div>
      )}

      {activeTab === "expressions" && (
        <div className="flex flex-col items-center gap-2">
          <div className="transition-transform duration-200 hover:scale-110">
            <Bea
              size={64}
              color="#8B5CF6"
              face={{ eyes: "wink", mouth: "grin" }}
              animated
              title="Bea Expression"
            />
          </div>
          <span className="text-[11px] text-muted-foreground">Bea · #8B5CF6</span>
        </div>
      )}

      {activeTab === "stack" && (
        <div className="flex items-center -space-x-3">
          <div className="relative size-11 rounded-full bg-background ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
            <Pip size={44} animated />
          </div>
          <div className="relative size-11 rounded-full bg-background ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
            <Juno size={44} animated />
          </div>
          <div className="relative size-11 rounded-full bg-background ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
            <Nova size={44} animated />
          </div>
          <div className="relative size-11 rounded-full bg-background ring-2 ring-background transition-transform duration-200 hover:z-10 hover:scale-110">
            <Otto size={44} animated />
          </div>
        </div>
      )}

      {activeTab === "presence" && (
        <div className="relative inline-flex">
          <Rex
            size={60}
            animated
            className="cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95"
            title="Rex Presence"
          />
          <span className="absolute right-0 bottom-0 size-3 rounded-full bg-emerald-500 ring-2 ring-background" />
        </div>
      )}
    </div>
  );
}
