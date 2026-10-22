/**
 * @title "AI Feedback Modal"
 * @description "RLHF quality reporting card capturing categorical feedback on hallucination, tone, inaccuracy, and style."
 */
"use client";

import * as React from "react";
import { ThumbsDown, Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const CATEGORIES = [
  "Inaccurate facts",
  "Hallucination",
  "Didn't follow prompt",
  "Formatting issue",
  "Superficial or lazy",
];

export default function AiFeedbackModal() {
  const [selected, setSelected] = React.useState<string[]>([]);
  const [comment, setComment] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const toggleCategory = (cat: string) => {
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  const handleSubmit = () => {
    if (selected.length > 0 || comment.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      {submitted ? (
        <div className="flex flex-col items-center justify-center py-6 text-center space-y-2">
          <div className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground">
            <Check className="size-5" />
          </div>
          <h4 className="text-sm font-medium text-foreground">Feedback Submitted</h4>
          <p className="text-xs text-muted-foreground">Thank you for helping improve model response quality.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-muted text-foreground">
              <ThumbsDown className="size-4" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground">Provide Output Feedback</h3>
              <p className="text-xs text-muted-foreground">What went wrong with this generation?</p>
            </div>
          </div>

          {/* Categorical tags */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isPicked = selected.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs transition-colors ${
                    isPicked
                      ? "bg-foreground text-background font-medium"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Optional comment */}
          <div className="rounded-2xl bg-muted/30 p-3">
            <textarea
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What could be improved? (optional)"
              className="w-full resize-none bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          {/* Footer Submit */}
          <div className="flex justify-end gap-2">
            <Button
              variant="default"
              size="sm"
              onClick={handleSubmit}
              disabled={selected.length === 0 && !comment.trim()}
              className="h-8 gap-1.5 text-xs"
            >
              <span>Submit Feedback</span>
              <Send className="size-3" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
