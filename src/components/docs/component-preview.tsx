"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/docs/copy-button";
import { Terminal } from "lucide-react";

interface ComponentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  children: React.ReactNode;
  align?: "center" | "start" | "end";
}

export function ComponentPreview({
  name,
  children,
  className,
  align = "center",
  ...props
}: ComponentPreviewProps) {
  const installCommand = `npx shadcn@latest add http://localhost:3000/r/${name}.json`;

  return (
    <div
      className={cn("group relative my-4 flex flex-col space-y-2", className)}
      {...props}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="size-4 text-muted-foreground" />
          <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm text-muted-foreground">
            {installCommand}
          </code>
        </div>
        <CopyButton value={installCommand} />
      </div>
      <div
        className={cn(
          "preview flex min-h-[350px] w-full justify-center rounded-xl border bg-background p-10 ring-offset-background",
          {
            "items-center": align === "center",
            "items-start": align === "start",
            "items-end": align === "end",
          }
        )}
      >
        {children}
      </div>
    </div>
  );
}
