/**
 * @title "AI Tool Call Card"
 * @description "Human-in-the-loop review card for AI function calls with inspectable payloads and approve/reject actions."
 */
"use client";

import * as React from "react";
import { Terminal, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AiToolCallCard() {
  const [status, setStatus] = React.useState<"idle" | "approved" | "rejected">("idle");

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-muted text-foreground">
              <Terminal className="size-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground text-sm">Action Authorization</span>
                <Badge variant="outline" className="font-mono text-[10px] uppercase">
                  tool: send_invitation
                </Badge>
              </div>
              <p className="text-muted-foreground text-xs">
                The AI requested permission to execute an external call
              </p>
            </div>
          </div>
        </div>

        {/* Function Arguments / Payload */}
        <div className="rounded-2xl bg-muted/40 p-4 font-mono text-xs">
          <div className="mb-1.5 text-muted-foreground">{/* Function Payload */}</div>
          <div className="space-y-0.5 text-foreground">
            <div>
              <span className="text-muted-foreground">recipient:</span>{" "}
              &quot;alex.dev@example.com&quot;
            </div>
            <div>
              <span className="text-muted-foreground">role:</span> &quot;workspace_admin&quot;
            </div>
            <div>
              <span className="text-muted-foreground">send_email:</span> true
            </div>
          </div>
        </div>

        {/* Action Controls */}
        {status === "idle" ? (
          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStatus("rejected")}
              className="h-8 gap-1.5 text-muted-foreground text-xs hover:text-foreground">
              <X className="size-3.5" />
              <span>Reject</span>
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => setStatus("approved")}
              className="h-8 gap-1.5 text-xs">
              <Check className="size-3.5" />
              <span>Approve Action</span>
            </Button>
          </div>
        ) : (
          <div className="rounded-2xl bg-muted/20 p-3 text-center font-medium text-foreground text-xs">
            {status === "approved"
              ? "✓ Action approved and executed successfully."
              : "✕ Action execution cancelled."}
          </div>
        )}
      </div>
    </div>
  );
}
