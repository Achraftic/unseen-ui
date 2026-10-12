"use client";

import * as React from "react";
import { Check, Copy, Terminal } from "lucide-react";
import {
  DOTMATES_METADATA,
  Pip,
  Bea,
  Juno,
  Kai,
  Lio,
  Moss,
  Nova,
  Otto,
  Rex,
  Zuri,
} from "@/components/dotmates";
import { Button } from "@/components/ui/button";
import { DotmatesUsageExamples } from "./usage-examples";

const AVATAR_MAP = {
  pip: Pip,
  bea: Bea,
  juno: Juno,
  kai: Kai,
  lio: Lio,
  moss: Moss,
  nova: Nova,
  otto: Otto,
  rex: Rex,
  zuri: Zuri,
};

export interface DotmatesRosterSectionProps {
  highlightedCodeMap?: Record<string, string>;
}

export function DotmatesRosterSection({ highlightedCodeMap }: DotmatesRosterSectionProps = {}) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [copiedSuite, setCopiedSuite] = React.useState(false);

  const handleCopySuiteCli = () => {
    navigator.clipboard.writeText("npx shadcn@latest add @unseen-ui/dotmates");
    setCopiedSuite(true);
    setTimeout(() => setCopiedSuite(false), 2000);
  };

  const handleCopyCli = (id: string) => {
    navigator.clipboard.writeText(`npx shadcn@latest add @unseen-ui/dotmate-${id}`);
    setCopiedId(`cli-${id}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyJsx = (id: string, name: string) => {
    navigator.clipboard.writeText(`<${name} size={64} />`);
    setCopiedId(`jsx-${id}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-10">
      {/* Installation Banner */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl bg-card p-6 shadow-none sm:flex-row sm:p-8">
        <div className="flex items-center gap-3.5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-muted text-foreground">
            <Terminal className="size-5" />
          </div>
          <div className="space-y-0.5">
            <p className="font-medium text-foreground text-sm">Install Complete DotMates Suite</p>
            <p className="font-mono text-muted-foreground text-xs">
              npx shadcn@latest add @unseen-ui/dotmates
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopySuiteCli}
          className="gap-2 text-xs shadow-none"
        >
          {copiedSuite ? (
            <>
              <Check className="size-3.5 text-success" />
              <span>Copied Command</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copy Suite CLI</span>
            </>
          )}
        </Button>
      </div>

      {/* Roster Header */}
      <div className="space-y-1">
        <h2 className="font-medium text-foreground text-2xl tracking-tight">
          Individual Avatar Blocks
        </h2>
        <p className="text-muted-foreground text-sm">
          Each avatar is also packaged as an independent block ready to install on demand.
        </p>
      </div>

      {/* Avatars Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {DOTMATES_METADATA.map((meta) => {
          const Comp = AVATAR_MAP[meta.id as keyof typeof AVATAR_MAP];
          const isCliCopied = copiedId === `cli-${meta.id}`;
          const isJsxCopied = copiedId === `jsx-${meta.id}`;

          return (
            <div
              key={meta.id}
              className="group flex flex-col justify-between rounded-3xl bg-card p-6 shadow-none transition-colors hover:bg-muted/30"
            >
              {/* Avatar Preview */}
              <div className="flex min-h-[140px] items-center justify-center rounded-2xl bg-muted/30 p-6">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <Comp size={76} />
                </div>
              </div>

              {/* Meta details */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground text-sm">{meta.name}</span>
                  <div
                    className="size-3.5 rounded-full ring-1 ring-border"
                    style={{ backgroundColor: meta.defaultColor }}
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
                  onClick={() => handleCopyCli(meta.id)}
                  className="flex-1 gap-1 text-[11px] shadow-none"
                  title={`Copy CLI command for ${meta.name}`}
                >
                  {isCliCopied ? (
                    <>
                      <Check className="size-3 text-success" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Terminal className="size-3" />
                      <span>CLI</span>
                    </>
                  )}
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopyJsx(meta.id, meta.name)}
                  className="flex-1 gap-1 text-[11px] shadow-none"
                  title={`Copy JSX for ${meta.name}`}
                >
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
        })}
      </div>

      {/* Usage & Code Examples Section */}
      <DotmatesUsageExamples highlightedCodeMap={highlightedCodeMap} />
    </div>
  );
}
