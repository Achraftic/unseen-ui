/**
 * @title "Floating Chat Button"
 * @description "A floating action button that toggles an AI assistant chat popover or drawer widget."
 */
"use client";

import * as React from "react";
import { ArrowUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bea } from "@/components/dotmates";
import { AnimatePresence, motion } from "motion/react";
import { Input } from "@/components/ui/input";

export interface FloatingChatButtonProps {
  className?: string;
  defaultOpen?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  content: string;
}

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: "1",
    sender: "ai",
    content: "Hello! How can I assist you with your project today?",
  },
  {
    id: "2",
    sender: "user",
    content: "Explore blocks",
  },
  {
    id: "3",
    sender: "ai",
    content: "Check out the new DotMates collection and AI elements blocks!",
  },
];

const SUGGESTIONS = ["Browse blocks", "Documentation", "Templates"];

export function FloatingChatButton({ className, defaultOpen = false }: FloatingChatButtonProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const [messages, setMessages] = React.useState<ChatMessage[]>(DEFAULT_MESSAGES);
  const [input, setInput] = React.useState("");
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSend = (text?: string) => {
    const content = (text ?? input).trim();
    if (!content) return;

    const userMessage: ChatMessage = {
      id: String(Date.now()),
      sender: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!text) setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          sender: "ai",
          content: `Here are the recommended resources for "${content}".`,
        },
      ]);
    }, 450);
  };

  const handleNewSession = () => {
    setMessages(messages.length === 0 ? DEFAULT_MESSAGES : []);
  };

  return (
    <div
      className={cn(
        "absolute right-0 bottom-0 flex items-center justify-center p-6 sm:p-10",
        className,
      )}>
      <div ref={containerRef} className="relative">
        <Button
          size="icon"
          variant="secondary"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label={isOpen ? "Close AI chat assistant" : "Open AI chat assistant"}
          className={cn(
            "relative size-12 rounded-full shadow-none transition-transform active:scale-95",
            isOpen ? "-z-10" : "z-10",
          )}>
          {isOpen ? (
            <X className="size-6 transition-transform" />
          ) : (
            <Bea animated className="size-10 transition-transform" />
          )}
        </Button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              role="dialog"
              aria-label="AI Assistant Chat"
              initial={{ width: 0, height: 0, x: 0, y: 0, zIndex: 20 }}
              animate={{ width: 320, height: 412, x: 0, y: 0, zIndex: 20 }}
              exit={{
                width: 0,
                height: 0,
                x: -16,
                y: -16,
                zIndex: 0,
                transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
              }}
              transition={{
                duration: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: "bottom right", zIndex: isOpen ? 20 : 0 }}
              className="absolute right-0 bottom-0 overflow-hidden rounded-2xl bg-muted shadow-none">
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.18, ease: "easeOut" },
                }}
                className="flex h-[412px] w-[320px] shrink-0 flex-col justify-between p-4">
                {/* Header */}
                <div className="flex h-[40px] items-center justify-between gap-1">
                  <div className="flex flex-1 items-center gap-2">
                    <div className="relative flex items-center justify-center">
                      <Bea animated size={26} />
                      <span className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full bg-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground text-xs leading-tight">
                        Bea Assistant
                      </h4>
                      <p className="text-[10px] text-muted-foreground leading-none">Online</p>
                    </div>
                  </div>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={handleNewSession}
                    className="h-6 rounded-full px-2 text-[10px] shadow-none">
                    {messages.length === 0 ? "Reset" : "New Session"}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon-xs"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close AI chat assistant"
                    className="size-6 rounded-full shadow-none">
                    <X className="size-3.5" />
                  </Button>
                </div>

                {/* Body: Discussion list or Empty State */}
                <div className="flex flex-1 flex-col overflow-y-auto py-2">
                  {messages.length === 0 ? (
                    <div className="flex flex-1 flex-col justify-center p-3">
                      <h5 className="font-medium font-serif text-base text-foreground">
                        How can I make
                        <br />
                        your experience easier?
                      </h5>
                      <p className="mt-1 text-muted-foreground text-xs leading-relaxed">
                        Ask about UnseenUI blocks, copy component code, or pick a starter template.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 pr-0.5">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={cn(
                            "flex",
                            message.sender === "user" ? "justify-end" : "justify-start",
                          )}>
                          <div
                            className={cn(
                              "max-w-[85%] p-3 text-xs shadow-none",
                              message.sender === "user"
                                ? "rounded-2xl rounded-tr-sm bg-primary text-primary-foreground"
                                : "rounded-2xl rounded-tl-sm bg-card text-card-foreground shadow-xs",
                            )}>
                            <p className="leading-relaxed">{message.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Suggestions & Input */}
                <div className="pt-2">
                  {/* List of suggestions */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {SUGGESTIONS.map((suggestion) => (
                      <Button
                        key={suggestion}
                        variant="secondary"
                        size="xs"
                        onClick={() => handleSend(suggestion)}
                        className="h-6 rounded-full bg-card px-2.5 text-[11px] text-muted-foreground shadow-xs hover:bg-card/80 hover:text-card-foreground">
                        {suggestion}
                      </Button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSend();
                    }}
                    className="relative mt-2 flex items-center gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      className="h-10 rounded-full bg-card pr-11 text-card-foreground text-xs shadow-none"
                      type="text"
                    />
                    <Button
                      type="submit"
                      size="icon-sm"
                      aria-label="Send message"
                      disabled={!input.trim()}
                      className="absolute top-1 right-1 rounded-full shadow-none disabled:opacity-40">
                      <ArrowUp className="size-3.5" />
                    </Button>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default FloatingChatButton;
