/**
 * @title "Floating Chat Button"
 * @description "A floating action button that toggles an AI assistant chat popover or drawer widget."
 */
"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bea } from "@/components/dotmates/bea";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Input } from "@/components/ui/input";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export interface FloatingChatButtonProps {
  className?: string;
  defaultOpen?: boolean;
  showHint?: boolean;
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

export function FloatingChatButton({
  className,
  defaultOpen = false,
  showHint = true,
}: FloatingChatButtonProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const [messages, setMessages] = React.useState<ChatMessage[]>(DEFAULT_MESSAGES);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const [isHelpPromptVisible, setIsHelpPromptVisible] = React.useState(!defaultOpen);
  const shouldReduceMotion = useReducedMotion();
  const streamingIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isHelpPromptVisible) return;

    const timeoutId = window.setTimeout(() => setIsHelpPromptVisible(false), 4000);
    return () => window.clearTimeout(timeoutId);
  }, [isHelpPromptVisible]);

  React.useEffect(() => {
    return () => {
      if (streamingIntervalRef.current) {
        clearInterval(streamingIntervalRef.current);
      }
    };
  }, []);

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
    if (!content || isTyping) return;

    if (streamingIntervalRef.current) {
      clearInterval(streamingIntervalRef.current);
      streamingIntervalRef.current = null;
    }

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!text) setInput("");
    setIsTyping(true);

    const fullResponse = content.toLowerCase().includes("doc")
      ? "You can view the full UnseenUI documentation at /docs for installation guides, CLI flags, and OKLCH color token references."
      : content.toLowerCase().includes("template")
        ? "Browse our application templates at /templates to find complete dashboards, landing pages, and production-ready app layouts."
        : `Here are the recommended resources for "${content}". You can inspect the source code, copy registry blocks, or install them directly via the shadcn CLI!`;

    setTimeout(() => {
      const aiId = `ai-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: aiId,
          sender: "ai",
          content: "",
        },
      ]);

      const chunks = fullResponse.split(/(?<=\s)|(?<=\n)/);
      let currentText = "";
      let chunkIndex = 0;

      streamingIntervalRef.current = setInterval(() => {
        if (chunkIndex < chunks.length) {
          currentText += chunks[chunkIndex];
          chunkIndex++;
          setMessages((prev) =>
            prev.map((m) => (m.id === aiId ? { ...m, content: currentText } : m)),
          );
        } else {
          if (streamingIntervalRef.current) {
            clearInterval(streamingIntervalRef.current);
            streamingIntervalRef.current = null;
          }
          setIsTyping(false);
        }
      }, 30);
    }, 300);
  };

  const handleNewSession = () => {
    if (streamingIntervalRef.current) {
      clearInterval(streamingIntervalRef.current);
      streamingIntervalRef.current = null;
    }
    setIsTyping(false);
    setMessages(messages.length === 0 ? DEFAULT_MESSAGES : []);
  };

  return (
    <>
      {showHint && (
        <div className="flex min-h-44 flex-col items-center justify-center px-6 text-center">
          <div className="text-muted-foreground inline-flex items-center gap-2 text-sm font-medium tracking-tight">
            <span>Chat lives in the bottom-right corner</span>
            <ArrowDownRight className="size-4 shrink-0" aria-hidden="true" />
          </div>
        </div>
      )}
      <div
        className={cn(
          "fixed right-0 bottom-0 z-50 flex items-center justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-10",
          className,
        )}>
        <div ref={containerRef} className="relative">
          <Button
            size="icon"
            variant="secondary"
            onClick={() => {
              setIsHelpPromptVisible(false);
              setIsOpen((prev) => !prev);
            }}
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
            {!isOpen && isHelpPromptVisible && (
              <motion.div
                initial={{
                  opacity: 0,
                  transform: shouldReduceMotion ? "translateY(0)" : "translateY(6px) scale(0.97)",
                }}
                animate={{ opacity: 1, transform: "translateY(0) scale(1)" }}
                exit={{
                  opacity: 0,
                  transform: shouldReduceMotion ? "translateY(0)" : "translateY(6px) scale(0.97)",
                }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.2,
                  ease: [0.23, 1, 0.32, 1],
                }}
                style={{ transformOrigin: "bottom right" }}
                className="absolute right-4 bottom-12 mb-2 max-w-[calc(100vw-2rem)] sm:right-6 sm:bottom-11 sm:mb-3">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIsHelpPromptVisible(false);
                    setIsOpen(true);
                  }}
                  className="bg-card text-card-foreground h-10 rounded-full rounded-br-none px-4 text-sm whitespace-nowrap shadow-none">
                  Hi 👋 there! Need help?
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                role="dialog"
                aria-label="AI Assistant Chat"
                initial={{ width: 0, height: 0, x: 0, y: 0, zIndex: 20 }}
                animate={{
                  width: "min(320px, calc(100vw - 2rem))",
                  height: "min(412px, calc(100dvh - 2rem))",
                  x: 0,
                  y: 0,
                  zIndex: 20,
                }}
                exit={{
                  width: 0,
                  height: 0,
                  x: -16,
                  y: -16,
                  zIndex: 0,
                  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                }}
                transition={{
                  duration: 0.58,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "bottom right", zIndex: isOpen ? 20 : 0 }}
                className="bg-muted absolute right-0 bottom-0 overflow-hidden rounded-2xl shadow-none">
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.18, ease: "easeOut" },
                  }}
                  className="flex h-[min(412px,calc(100dvh-2rem))] w-[min(320px,calc(100vw-2rem))] shrink-0 flex-col justify-between p-4">
                  {/* Header */}
                  <div className="flex h-10 shrink-0 items-center justify-between gap-1.5">
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      <div className="relative flex shrink-0 items-center justify-center">
                        <Bea animated size={26} />
                        <span className="bg-success absolute -right-0.5 -bottom-0.5 size-2 rounded-full" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-foreground truncate text-xs leading-tight font-medium">
                          Bea Assistant
                        </h4>
                        <p className="text-muted-foreground text-[11px] leading-none">Online</p>
                      </div>
                    </div>
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={handleNewSession}
                      className="bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 h-8 shrink-0 rounded-full px-2.5 text-[11px] shadow-none [@media(hover:hover)_and_(pointer:fine)]:h-6 [@media(hover:hover)_and_(pointer:fine)]:px-2 dark:ring-1">
                      {messages.length === 0 ? "Reset" : "New Session"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => setIsOpen(false)}
                      aria-label="Close AI chat assistant"
                      className="bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 size-8 shrink-0 rounded-full shadow-none [@media(hover:hover)_and_(pointer:fine)]:size-6 dark:ring-1">
                      <X className="size-3.5" />
                    </Button>
                  </div>

                  {/* Body: Discussion list or Empty State */}
                  <div className="relative flex min-h-0 flex-1 flex-col py-2">
                    {messages.length === 0 ? (
                      <div className="flex flex-1 flex-col justify-center p-3">
                        <h5 className="text-foreground text-base font-medium tracking-tight">
                          How can I make
                          <br />
                          your experience easier?
                        </h5>
                        <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                          Ask about UnseenUI blocks, copy component code, or pick a starter
                          template.
                        </p>
                      </div>
                    ) : (
                      <MessageScrollerProvider autoScroll defaultScrollPosition="last-anchor">
                        <MessageScroller className="relative h-full min-h-0">
                          <MessageScrollerViewport className="h-full">
                            <MessageScrollerContent className="space-y-3 px-1 py-1">
                              {messages.map((message) => (
                                <MessageScrollerItem
                                  key={message.id}
                                  scrollAnchor={message.sender === "user"}
                                  className={cn(
                                    "flex",
                                    message.sender === "user" ? "justify-end" : "justify-start",
                                  )}>
                                  <div
                                    className={cn(
                                      "max-w-[85%] text-xs shadow-none",
                                      message.sender === "user"
                                        ? "bg-primary text-primary-foreground rounded-xl rounded-tr-sm px-3 py-1.5"
                                        : "text-foreground rounded-xl rounded-tl-sm bg-transparent px-1 py-1",
                                    )}>
                                    {message.sender === "user" ? (
                                      <p className="leading-relaxed break-words whitespace-pre-wrap">
                                        {message.content}
                                      </p>
                                    ) : (
                                      <div className="[&>code]:bg-muted/70 [&>pre]:bg-muted space-y-1.5 text-xs leading-relaxed [&>code]:rounded-sm [&>code]:px-1 [&>code]:py-0.5 [&>code]:font-mono [&>code]:text-[11px] [&>ol]:mb-1.5 [&>ol]:list-decimal [&>ol]:pl-4 [&>p]:mb-1.5 [&>p:last-child]:mb-0 [&>pre]:my-1.5 [&>pre]:overflow-x-auto [&>pre]:rounded-md [&>pre]:p-2 [&>strong]:font-medium [&>ul]:mb-1.5 [&>ul]:list-disc [&>ul]:pl-4">
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                          {message.content}
                                        </ReactMarkdown>
                                      </div>
                                    )}
                                  </div>
                                </MessageScrollerItem>
                              ))}
                              {isTyping && messages[messages.length - 1]?.sender === "user" && (
                                <div className="flex w-max items-center px-1 py-1">
                                  <p className="text-muted-foreground text-xs">Thinking...</p>
                                </div>
                              )}
                            </MessageScrollerContent>
                          </MessageScrollerViewport>
                          <MessageScrollerButton />
                        </MessageScroller>
                      </MessageScrollerProvider>
                    )}
                  </div>

                  {/* Suggestions & Input */}
                  <div className="pt-2">
                    {/* List of suggestions */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {SUGGESTIONS.map((suggestion) => (
                        <Button
                          key={suggestion}
                          variant="ghost"
                          size="xs"
                          onClick={() => handleSend(suggestion)}
                          className="bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 h-8 rounded-full px-2.5 text-[11px] shadow-none [@media(hover:hover)_and_(pointer:fine)]:h-6 dark:ring-1">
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
                        className="bg-card text-card-foreground h-10 rounded-full pr-11 text-xs shadow-none"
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
    </>
  );
}

export default FloatingChatButton;
