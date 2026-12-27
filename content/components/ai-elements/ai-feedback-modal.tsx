/**
 * @title "AI Feedback Modal"
 * @description "RLHF quality reporting card capturing categorical feedback on hallucination, tone, inaccuracy, and style."
 */
"use client";

import * as React from "react";
import { ThumbsDown, Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FEEDBACK_CATEGORIES = [
  "Inaccurate facts",
  "Hallucination",
  "Didn't follow prompt",
  "Formatting issue",
  "Superficial or lazy",
];

export interface AiFeedbackModalProps {
  onSubmitFeedback?: (feedback: { categories: string[]; comment: string }) => void;
  onCancel?: () => void;
  className?: string;
}

export default function AiFeedbackModal({
  onSubmitFeedback,
  onCancel,
  className = "",
}: AiFeedbackModalProps) {
  const [selected, setSelected] = React.useState<string[]>([]);
  const [comment, setComment] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const toggleCategory = (cat: string) => {
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  const handleSubmit = () => {
    if (selected.length > 0 || comment.trim()) {
      setSubmitted(true);
      onSubmitFeedback?.({ categories: selected, comment });
    }
  };

  return (
    <div className={`w-full max-w-xl p-2 sm:p-4 ${className}`.trim()}>
      {submitted ? (
        <div className="flex flex-col items-center justify-center space-y-2 py-6 text-center">
          <div className="bg-muted text-foreground flex size-10 items-center justify-center rounded-full">
            <Check className="size-5" />
          </div>
          <h4 className="text-foreground text-sm font-medium">Feedback Submitted</h4>
          <p className="text-muted-foreground text-xs">
            Thank you for helping improve model response quality.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center gap-2.5">
            <div className="bg-muted text-foreground flex size-8 items-center justify-center rounded-xl">
              <ThumbsDown className="size-4" />
            </div>
            <div>
              <h3 className="text-foreground text-sm font-medium">Provide Output Feedback</h3>
              <p className="text-muted-foreground text-xs">What went wrong with this generation?</p>
            </div>
          </div>

          {/* Categorical tags */}
          <div className="flex flex-wrap gap-2">
            {FEEDBACK_CATEGORIES.map((cat) => {
              const isPicked = selected.includes(cat);
              return (
                <Button
                  key={cat}
                  type="button"
                  variant={isPicked ? "default" : "secondary"}
                  size="sm"
                  onClick={() => toggleCategory(cat)}
                  className={`h-auto rounded-full px-3 py-1 text-xs font-normal transition-colors ${
                    isPicked
                      ? "bg-foreground text-background hover:bg-foreground/90 font-medium"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}>
                  {cat}
                </Button>
              );
            })}
          </div>

          {/* Optional comment */}
          <div className="bg-muted/30 rounded-2xl p-3">
            <textarea
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What could be improved? (optional)"
              className="text-foreground placeholder:text-muted-foreground w-full resize-none bg-transparent text-xs focus:outline-none"
            />
          </div>

          {/* Footer Submit */}
          <div className="flex justify-end gap-2">
            {onCancel && (
              <Button variant="ghost" size="sm" onClick={onCancel} className="h-8 text-xs">
                Cancel
              </Button>
            )}
            <Button
              variant="default"
              size="sm"
              onClick={handleSubmit}
              disabled={selected.length === 0 && !comment.trim()}
              className="h-8 gap-1.5 text-xs">
              <span>Submit Feedback</span>
              <Send className="size-3" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
