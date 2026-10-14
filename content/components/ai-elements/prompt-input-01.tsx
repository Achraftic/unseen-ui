/**
 * @title "Interactive Chat Thread"
 * @description "AI prompt chat layout with suggestion cards, model switcher controls, and prompt textarea."
 */
"use client";

import * as React from "react";
import {
  ArchiveIcon,
  ArrowRight,
  AudioLinesIcon,
  Check,
  Code,
  Copy,
  Database,
  Layout,
  ZapIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const TRANSITION_EASE = [0.23, 1, 0.32, 1] as const;

interface Suggestion {
  icon: React.ReactNode;
  text: string;
  response: string;
}

interface ThreadMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const SUGGESTIONS: Suggestion[] = [
  {
    icon: <Layout className="size-4" />,
    text: "Generate a UI layout from a description",
    response:
      "Here is a recommended layout structure:\n\n- **Header**: Sticky navigation with command palette\n- **Hero**: Value proposition with dynamic preview dock\n- **Feature Grid**: 3-column masonry with tactile cards\n- **Call to Action**: High-conversion email capture block",
  },
  {
    icon: <Code className="size-4" />,
    text: "Export clean React components",
    response:
      "Your component has been modularized into 3 clean primitives:\n\n1. `<ChatViewport />`: Headless scroll observer\n2. `<ChatMessageItem />`: Anchored turn boundary\n3. `<ChatPromptInput />`: Controlled multiline input\n\nAll exported with TypeScript types and zero external styles.",
  },
  {
    icon: <Database className="size-4" />,
    text: "Add a backend model with one click",
    response:
      "Backend adapter connected successfully:\n\n- **Model**: Claude 3.5 Sonnet (Streaming endpoint)\n- **Latency**: 142ms initial token time to first byte\n- **Fallback**: Graceful fallback to GPT-4o on rate limit",
  },
];

function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        table: ({ children }) => (
          <div className="typeset-scroll my-2 overflow-x-auto">
            <table className="w-full text-left text-xs">{children}</table>
          </div>
        ),
      }}>
      {content}
    </ReactMarkdown>
  );
}

export default function PromptInput01() {
  const [prompt, setPrompt] = React.useState("");
  const [messages, setMessages] = React.useState<ThreadMessage[]>([]);
  const [isTyping, setIsTyping] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const submitMessage = (textToSend: string, customResponse?: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMessage: ThreadMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setIsTyping(true);

    setTimeout(() => {
      const assistantMessage: ThreadMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content:
          customResponse ||
          `I generated an interface plan for "${trimmed}":\n\n- Verified component tokens against warm OKLCH palette\n- Layout configured for responsive container wrapping\n- Added keyboard navigable focus states`,
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    submitMessage(suggestion.text, suggestion.response);
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <motion.div
        initial={false}
        animate={{
          height: messages.length > 0 ? "90vh" : "auto",
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          ease: TRANSITION_EASE,
        }}
        style={{ willChange: "height" }}
        className="flex flex-col gap-3 overflow-hidden">
        {/* Discussion Transcript Viewport */}
        <AnimatePresence>
          {messages.length > 0 && (
            <motion.div
              key="discussion-viewport"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: TRANSITION_EASE,
              }}
              className="min-h-0 flex-1 overflow-y-auto rounded-3xl p-4 outline-none">
              <div
                role="log"
                aria-relevant="additions"
                aria-busy={isTyping}
                className="flex flex-col gap-3">
                {messages.map((msg) =>
                  msg.role === "user" ? (
                    <motion.div
                      key={msg.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.22,
                        ease: TRANSITION_EASE,
                      }}
                      className="flex flex-col items-end gap-1">
                      <div className="max-w-[85%] rounded-2xl bg-primary px-4 py-2.5 text-primary-foreground text-sm leading-relaxed sm:max-w-[75%]">
                        <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                      </div>
                      <div className="flex items-center gap-1.5 px-1 text-muted-foreground/60">
                        <span className="text-[10px]">{msg.timestamp}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => handleCopy(msg.content, msg.id)}
                          className="size-6 text-muted-foreground hover:text-foreground"
                          aria-label="Copy prompt">
                          {copiedId === msg.id ? (
                            <Check className="size-3 text-emerald-500" />
                          ) : (
                            <Copy className="size-3" />
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={msg.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.25,
                        ease: TRANSITION_EASE,
                      }}
                      className="flex flex-col items-start gap-1">
                      <div className="w-fit min-w-[120px] max-w-[88%] sm:max-w-[85%]">
                        <div className="w-full rounded-2xl bg-muted/60 p-4 text-foreground text-sm leading-relaxed">
                          <div className="typeset typeset-chat max-w-none text-inherit text-sm [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                            <MarkdownContent content={msg.content} />
                          </div>
                        </div>
                        <div className="mt-1 flex items-center justify-between px-1 text-muted-foreground/60">
                          <span className="text-[10px]">{msg.timestamp}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => handleCopy(msg.content, msg.id)}
                            className="size-6 text-muted-foreground hover:text-foreground"
                            aria-label="Copy response">
                            {copiedId === msg.id ? (
                              <Check className="size-3 text-emerald-500" />
                            ) : (
                              <Copy className="size-3" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ),
                )}

                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.2,
                        ease: TRANSITION_EASE,
                      }}
                      className="flex w-max max-w-[85%] items-center gap-2 rounded-2xl bg-muted/50 px-4 py-2.5 text-muted-foreground text-xs">
                      <div className="flex items-center gap-1">
                        <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-primary" />
                      </div>
                      <span>Generating interface plan...</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prompt Input Box */}
        <div className="mt-auto w-full rounded-3xl border border-border bg-muted/40 p-3 sm:p-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitMessage(prompt);
              }
            }}
            className="min-h-24 w-full resize-none border-0 bg-transparent p-2 text-foreground text-sm outline-none placeholder:text-muted-foreground focus:ring-0"
            placeholder="Type here your prompt..."
          />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="rounded-lg bg-card font-normal text-muted-foreground text-xs hover:bg-muted hover:text-foreground">
                Design Style
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="rounded-lg bg-card font-normal text-muted-foreground text-xs hover:bg-muted hover:text-foreground">
                <ArchiveIcon className="size-3.5" />
                <span>Ideas</span>
              </Button>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="rounded-lg bg-card font-normal text-muted-foreground text-xs hover:bg-muted hover:text-foreground">
                <ZapIcon className="size-3.5" />
                <span>Framer AI</span>
              </Button>
              <Button
                type="button"
                size="sm"
                className="size-8 rounded-full p-0"
                onClick={() => submitMessage(prompt)}
                aria-label="Submit prompt">
                <AudioLinesIcon className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Suggestion list */}
        <AnimatePresence>
          {messages.length === 0 && (
            <motion.div
              key="suggestions-list"
              initial={false}
              animate={{ opacity: 1, height: "auto" }}
              exit={{
                opacity: 0,
                height: 0,
                scale: 0.98,
                transition: {
                  duration: shouldReduceMotion ? 0 : 0.22,
                  ease: TRANSITION_EASE,
                },
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: TRANSITION_EASE,
              }}
              className="overflow-hidden rounded-3xl bg-card/60">
              <div className="flex flex-col gap-3 p-3 sm:p-4">
                <div className="flex flex-col gap-1.5">
                  {SUGGESTIONS.map((suggestion, index) => (
                    <motion.div
                      key={suggestion.text}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.24,
                        delay: shouldReduceMotion ? 0 : index * 0.05,
                        ease: TRANSITION_EASE,
                      }}>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="group h-auto w-full items-center justify-start gap-3 whitespace-normal rounded-xl p-3 text-left font-normal text-muted-foreground text-xs transition-all hover:bg-muted/80 hover:text-foreground active:scale-[0.98]">
                        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted/60 transition-transform group-hover:scale-105">
                          {suggestion.icon}
                        </div>
                        <span className="flex-1 font-medium text-foreground">
                          {suggestion.text}
                        </span>
                        <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
