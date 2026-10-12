/**
 * @title "Interactive Chat Thread"
 * @description "AI prompt chat layout with suggestion cards, model switcher controls, and prompt textarea."
 */
"use client";

import * as React from "react";
import {
  ArchiveIcon,
  ArrowDown,
  ArrowRight,
  AudioLinesIcon,
  Check,
  Code,
  Copy,
  Database,
  Sparkles,
  ZapIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Suggestion {
  icon: React.ReactNode;
  text: string;
  response: string;
}

interface ThreadMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: string;
  timestamp: string;
}

const SUGGESTIONS: Suggestion[] = [
  {
    icon: <Sparkles className="size-4" strokeWidth={1.3} />,
    text: "Generate a UI layout from a description",
    response:
      "Here is a recommended layout structure:\n\n- **Header**: Sticky navigation with command palette\n- **Hero**: Value proposition with dynamic preview dock\n- **Feature Grid**: 3-column masonry with tactile cards\n- **Call to Action**: High-conversion email capture block",
  },
  {
    icon: <Code className="size-4" strokeWidth={1.3} />,
    text: "Export clean React components",
    response:
      "Your component has been modularized into 3 clean primitives:\n\n1. `<ChatViewport />`: Headless scroll observer\n2. `<ChatMessageItem />`: Anchored turn boundary\n3. `<ChatPromptInput />`: Controlled multiline input\n\nAll exported with TypeScript types and zero external styles.",
  },
  {
    icon: <Database className="size-4" strokeWidth={1.3} />,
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
  const [activeMode, _setActiveMode] = React.useState<string | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [isAtBottom, setIsAtBottom] = React.useState(true);

  const scrollViewportRef = React.useRef<HTMLDivElement>(null);
  const threadEndRef = React.useRef<HTMLDivElement>(null);

  // Monitor scroll position to follow live edge without moving reader against intent
  const handleScroll = React.useCallback(() => {
    const el = scrollViewportRef.current;
    if (!el) return;
    const threshold = 40;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= threshold;
    setIsAtBottom(atBottom);
  }, []);

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = "smooth") => {
    threadEndRef.current?.scrollIntoView({ behavior });
  }, []);

  // Follow output only while the reader is at the live edge
  React.useEffect(() => {
    if (isAtBottom && messages.length > 0) {
      scrollToBottom("smooth");
    }
  }, [messages, isTyping, isAtBottom, scrollToBottom]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const submitMessage = (textToSend: string, customResponse?: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMessage: ThreadMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: textToSend.trim(),
      mode: activeMode ?? undefined,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setIsTyping(true);
    setIsAtBottom(true);

    setTimeout(() => {
      const assistantMessage: ThreadMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content:
          customResponse ||
          `I generated an interface plan for "${textToSend.trim()}":\n\n- Verified component tokens against warm OKLCH palette\n- Layout configured for responsive container wrapping\n- Added keyboard navigable focus states`,
        mode: activeMode ?? undefined,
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
    <div className="relative w-full max-w-3xl">
      <div className="flex flex-col gap-3">
        {/* Discussion Transcript Viewport */}
        {messages.length > 0 && (
          <div className="relative">
            <div
              ref={scrollViewportRef}
              onScroll={handleScroll}
              role="region"
              aria-label="Messages"
              className="max-h-[340px] overflow-y-auto rounded-3xl p-4 outline-none">
              <div
                role="log"
                aria-relevant="additions"
                aria-busy={isTyping}
                className="flex flex-col gap-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col gap-1 text-sm leading-relaxed",
                      msg.role === "user" ? "items-end" : "items-start",
                    )}>
                    <div
                      className={cn(
                        "max-w-[88%] rounded-2xl px-4 py-2.5 transition-all",
                        msg.role === "user"
                          ? "rounded-tr-xs bg-primary text-primary-foreground"
                          : "rounded-tl-xs border border-border bg-muted/40 text-foreground shadow-xs",
                      )}>
                      {msg.mode && (
                        <span
                          className={cn(
                            "mb-1.5 inline-block rounded-md px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider",
                            msg.role === "user"
                              ? "bg-primary-foreground/20 text-primary-foreground"
                              : "bg-muted text-muted-foreground",
                          )}>
                          {msg.mode}
                        </span>
                      )}

                      <div className="typeset typeset-chat max-w-none text-inherit">
                        <MarkdownContent content={msg.content} />
                      </div>

                      {msg.role === "assistant" && (
                        <div className="mt-2 flex items-center justify-end pt-1 text-[10px] text-muted-foreground">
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
                      )}
                    </div>
                    <span className="px-1 text-[10px] text-muted-foreground/60">
                      {msg.timestamp}
                    </span>
                  </div>
                ))}

                {isTyping && (
                  <div className="fade-in flex max-w-[85%] animate-in items-center gap-2 rounded-2xl rounded-tl-xs border border-border bg-muted/40 px-4 py-2.5 text-muted-foreground text-xs shadow-xs duration-300">
                    <div className="flex items-center gap-1">
                      <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-primary" />
                    </div>
                    <span>Generating interface plan...</span>
                  </div>
                )}
                <div ref={threadEndRef} />
              </div>
            </div>

            {/* Jump to latest button when reader scrolls away from live edge */}
            {!isAtBottom && (
              <div className="fade-in zoom-in-95 absolute right-4 bottom-3 z-10 animate-in duration-200">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setIsAtBottom(true);
                    scrollToBottom("smooth");
                  }}
                  className="h-7 gap-1 rounded-full px-2.5 text-xs">
                  <ArrowDown className="size-3" />
                  <span>Jump to latest</span>
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Prompt Input Box */}
        <div className="rounded-3xl border border-border bg-muted/40 p-3 sm:p-4">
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
                variant="ghost"
                className="h-8 rounded-lg font-normal text-muted-foreground text-xs hover:bg-muted hover:text-foreground">
                Design Style
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-8 gap-1 rounded-lg font-normal text-muted-foreground text-xs hover:bg-muted hover:text-foreground">
                <ArchiveIcon className="size-3.5" />
                <span>Ideas</span>
              </Button>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-8 gap-1 rounded-lg font-normal text-muted-foreground text-xs hover:bg-muted hover:text-foreground">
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

        {/* Suggestion list without borders or shadows */}
        <div className="flex flex-col gap-3 rounded-3xl bg-card/60 p-3 sm:p-4">
          <div className="flex flex-col gap-1.5">
            {SUGGESTIONS.map((suggestion) => (
              <Button
                type="button"
                variant="ghost"
                key={suggestion.text}
                onClick={() => handleSuggestionClick(suggestion)}
                className="group h-auto w-full items-center justify-start gap-3 whitespace-normal rounded-xl p-3 text-left font-normal text-muted-foreground text-xs hover:bg-muted/80 hover:text-foreground active:scale-[0.99]">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted/60 transition-transform group-hover:scale-105">
                  {suggestion.icon}
                </div>
                <span className="flex-1 font-medium text-foreground">{suggestion.text}</span>
                <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
