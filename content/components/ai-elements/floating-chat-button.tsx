/**
 * @title "Floating Chat Button"
 * @description "A floating action button that toggles an AI assistant chat popover or drawer widget."
 */
"use client";

import * as React from "react";
import { MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FloatingChatButtonProps {
  className?: string;
  defaultOpen?: boolean;
}

export function FloatingChatButton({
  className,
  defaultOpen = false,
}: FloatingChatButtonProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <div
      className={cn(
        "relative flex min-h-[360px] w-full items-end justify-end p-6 sm:p-10",
        className
      )}
    >
  
      <Button
        size="icon"
        variant="default"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI chat assistant" : "Open AI chat assistant"}
        className="size-12 rounded-full shadow-none transition-transform active:scale-95"
      >
        {isOpen ? (
          <X className="size-5 transition-transform" />
        ) : (
          <MessageSquare className="size-5 transition-transform" />
        )}
      </Button>
    </div>
  );
}

export default FloatingChatButton;
