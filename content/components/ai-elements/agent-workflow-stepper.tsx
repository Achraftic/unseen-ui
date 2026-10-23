/**
 * @title "Agent Workflow Stepper"
 * @description "Multi-step agent execution pipeline timeline with live spinners, step completion marks, and duration logs."
 */
"use client";
import { Check, Loader2, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Step {
  id: number;
  label: string;
  detail: string;
  status: "complete" | "running" | "pending";
}

const STEPS: Step[] = [
  {
    id: 1,
    label: "Search Knowledge Base",
    detail: "Scanned 14 documentation files",
    status: "complete",
  },
  {
    id: 2,
    label: "Evaluate Dependencies",
    detail: "Checked shadcn primitives & tokens",
    status: "complete",
  },
  {
    id: 3,
    label: "Synthesize Solution",
    detail: "Streaming code generation in progress...",
    status: "running",
  },
  {
    id: 4,
    label: "Validate Type Signatures",
    detail: "Awaiting generation output",
    status: "pending",
  },
];

export default function AgentWorkflowStepper() {
  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-foreground text-sm">Multi-Step Execution</h3>
            <p className="text-muted-foreground text-xs">Autonomous workflow pipeline status</p>
          </div>
          <Badge variant="secondary" className="gap-1.5 text-foreground text-xs">
            <span className="size-1.5 animate-pulse rounded-full bg-foreground" />
            Active
          </Badge>
        </div>

        {/* Steps List */}
        <div className="space-y-4">
          {STEPS.map((step, idx) => {
            const isLast = idx === STEPS.length - 1;
            return (
              <div key={step.id} className="relative flex items-start gap-3.5">
                {/* Vertical connecting line */}
                {!isLast && (
                  <div className="absolute top-7 bottom-0 left-3.5 -mb-4 w-[1.5px] bg-muted" />
                )}

                {/* Status Indicator Icon */}
                <div className="relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full bg-muted">
                  {step.status === "complete" && <Check className="size-3.5 text-foreground" />}
                  {step.status === "running" && (
                    <Loader2 className="size-3.5 animate-spin text-foreground" />
                  )}
                  {step.status === "pending" && (
                    <Circle className="size-3 text-muted-foreground/40" />
                  )}
                </div>

                {/* Step Content */}
                <div className="space-y-0.5 pt-0.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-medium text-xs ${
                        step.status === "pending" ? "text-muted-foreground" : "text-foreground"
                      }`}>
                      {step.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-normal">{step.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
