"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import type { DotMateInfo } from "@/components/dotmates";
import { AVATAR_MAP } from "@/components/dotmates";
import { Button } from "@/components/ui/button";

export interface DotmateRosterCardProps {
  meta: DotMateInfo;
  index?: number;
  isAnimated?: boolean;
}

export function DotmateRosterCard({
  meta,
  index = 0,
  isAnimated = true,
}: DotmateRosterCardProps) {
  const [copiedAction, setCopiedAction] = React.useState<"cli" | "jsx" | null>(null);

  const handleCopyCli = () => {
    navigator.clipboard.writeText(`npx shadcn@latest add @unseen-ui/dotmate-${meta.id}`);
    setCopiedAction("cli");
    setTimeout(() => setCopiedAction(null), 2000);
  };

  const handleCopyJsx = () => {
    const code = isAnimated
      ? `<${meta.name} size={64} animated />`
      : `<${meta.name} size={64} />`;
    navigator.clipboard.writeText(code);
    setCopiedAction("jsx");
    setTimeout(() => setCopiedAction(null), 2000);
  };

  const Comp = AVATAR_MAP[meta.id as keyof typeof AVATAR_MAP];
  const isCliCopied = copiedAction === "cli";
  const isJsxCopied = copiedAction === "jsx";

  return (
    <div className="group flex flex-col justify-between rounded-3xl bg-card p-6 shadow-none outline-border transition-colors hover:outline-1">
      {/* Avatar Preview */}
      <div className="flex min-h-[140px] items-center justify-center rounded-2xl bg-muted/30 p-6">
        <div className="transition-transform duration-300 group-hover:scale-110">
          {Comp ? <Comp size={76} animated={isAnimated} /> : null}
        </div>
      </div>

      {/* Meta details */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-medium text-foreground text-sm">{meta.name}</span>
          <div
            className="size-3.5 rounded-full"
            style={{
              backgroundColor: meta.defaultColor,
              outline: `1px solid ${meta.defaultColor}`,
              outlineOffset: "1px",
            }}
            title={`Default color: ${meta.defaultColor}`}
          />
        </div>
        <p className="text-muted-foreground text-xs">
          {meta.shapeName} · {meta.personality}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex items-center gap-2 pt-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyCli}
          className="flex-1 gap-1 text-[11px] shadow-none"
          title={`Copy CLI command for ${meta.name}`}>
          {isCliCopied ? (
            <>
              <Check className="size-3 text-success" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>CLI</span>
            </>
          )}
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={handleCopyJsx}
          className="flex-1 gap-1 text-[11px] shadow-none"
          title={`Copy JSX for ${meta.name}`}>
          {isJsxCopied ? (
            <>
              <Check className="size-3 text-success" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>JSX</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
