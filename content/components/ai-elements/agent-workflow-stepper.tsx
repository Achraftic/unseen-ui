/**
 * @title "Agent Workflow Stepper"
 * @description "Multi-step agent execution pipeline timeline with live spinners, step completion marks, and duration logs."
 */
"use client";
import { Check, Loader2, Circle } from "lucide-react";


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
            <h3 className="text-foreground text-sm font-medium">Multi-Step Execution</h3>
            <p className="text-muted-foreground text-xs">Autonomous workflow pipeline status</p>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-2.5">
          {STEPS.map((step, idx) => {
            const isLast = idx === STEPS.length - 1;
            return (
              <div key={step.id} className="relative flex items-start gap-2.5">
                {/* Vertical connecting line */}
                {!isLast && (
                  <div className="bg-muted absolute top-4 bottom-0 left-2 -mb-3 w-[1.5px]" />
                )}

                {/* Status Indicator Icon */}
                <div className="bg-muted relative z-10 flex size-4 shrink-0 items-center justify-center rounded-full">
                  {step.status === "complete" && <Check className="text-foreground size-2" />}
                  {step.status === "running" && (
                    <Loader2 className="text-foreground size-2 animate-spin" />
                  )}
                  {step.status === "pending" && (
                    <Circle className="text-muted-foreground/40 size-2" />
                  )}
                </div>

                {/* Step Content */}
                <div className="space-y-0.5 pt-0.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-medium ${
                        step.status === "pending" ? "text-muted-foreground" : "text-foreground"
                      }`}>
                      {step.label}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-[10px] leading-normal">{step.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
