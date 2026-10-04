/**
 * @title "Gradient Prompt Bar"
 * @description "Curved glowing AI input bar with mode buttons (Deep Search, Reasoning) and send action."
 */
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUp, Check, ChevronDown, Copy, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  attachments?: string[];
  mode?: string;
  timestamp: string;
}

type AnswerDepth = "auto" | "fast" | "deep";

const DEPTH_OPTIONS: {
  id: AnswerDepth;
  label: string;
  description: string;
}[] = [
  {
    id: "auto",
    label: "Auto",
    description: "Smart depth adjusted automatically",
  },
  {
    id: "fast",
    label: "Fast",
    description: "Rapid, concise key takeaways",
  },
  {
    id: "deep",
    label: "Deep",
    description: "Comprehensive breakdown & architecture",
  },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    role: "user",
    content: "Can you review our user onboarding flow and suggest 3 high-impact UX improvements?",
    timestamp: "10:24 AM",
  },
  {
    id: "m-2",
    role: "assistant",
    content:
      "Here are 3 high-impact optimizations for your onboarding flow:\n\n1. **Progressive Profiling**: Defer secondary questions until the user reaches their initial aha moment.\n2. **Contextual Tooltips**: Replace the modal tour with inline micro-cues triggered by user action.\n3. **Frictionless Social Sign-in**: Place one-tap Google and GitHub authentication above email input.",
    mode: "Auto",
    timestamp: "10:24 AM",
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

export default function Chat02() {
  const [value, setValue] = React.useState("");
  const [answerDepth, setAnswerDepth] = React.useState<AnswerDepth>("auto");
  const [attachments, setAttachments] = React.useState<string[]>([]);
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isReplying, setIsReplying] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [isAtBottom, setIsAtBottom] = React.useState(true);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const scrollViewportRef = React.useRef<HTMLDivElement>(null);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  // Monitor scroll position to follow live edge without moving reader against intent
  const handleScroll = React.useCallback(() => {
    const el = scrollViewportRef.current;
    if (!el) return;
    const threshold = 40;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= threshold;
    setIsAtBottom(atBottom);
  }, []);

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  }, []);

  // Follow output only while the reader is at the live edge
  React.useEffect(() => {
    if (isAtBottom) {
      scrollToBottom("smooth");
    }
  }, [messages, isReplying, isAtBottom, scrollToBottom]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const names = Array.from(e.target.files).map((f) => f.name);
      setAttachments((prev) => [...prev, ...names]);
      e.target.value = "";
    }
  };

  const handleSend = () => {
    const textToSend = value.trim();
    if (!textToSend && attachments.length === 0) return;
    if (isReplying) return;

    const currentMode = answerDepth.charAt(0).toUpperCase() + answerDepth.slice(1);

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: textToSend,
      attachments: attachments.length > 0 ? [...attachments] : undefined,
      mode: currentMode,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMessage]);
    setValue("");
    setAttachments([]);
    setIsReplying(true);
    setIsAtBottom(true);

    // Simulated AI response tailored to answer depth
    setTimeout(
      () => {
        let replyContent = "";
        if (answerDepth === "fast") {
          replyContent = `**Fast Summary** for "${textToSend}":\n\n• **Progressive Profiling**: Request secondary data only after core activation.\n• **Contextual Cues**: Replace rigid multi-step tours with actionable micro-triggers.\n• **Streamlined Auth**: Promote one-tap OAuth buttons above text inputs.`;
        } else if (answerDepth === "deep") {
          replyContent = `### In-Depth Architectural Assessment\n\nComprehensive breakdown for "${textToSend}":\n\n#### 1. Progressive Profiling Architecture\nDefer secondary onboarding attributes until the user reaches their primary activation milestone. This reduces upfront cognitive friction and yields higher conversion across mobile and desktop breakpoints.\n\n#### 2. Contextual In-Flow Guidance\nEliminate rigid multi-step modal overlays. Inject inline micro-cues tethered to user scroll and interaction events, preserving full reading flow rhythm.\n\n#### 3. Frictionless Authentication Strategy\nElevate federated OAuth providers directly to the primary view with pre-warmed sessions and biometric fallbacks.`;
        } else {
          replyContent = `Here are 3 high-impact optimizations for your onboarding flow:\n\n1. **Progressive Profiling**: Defer secondary questions until the user reaches their initial aha moment.\n2. **Contextual Tooltips**: Replace the modal tour with inline micro-cues triggered by user action.\n3. **Frictionless Social Sign-in**: Place one-tap Google and GitHub authentication above email input.`;
        }

        const assistantMessage: ChatMessage = {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: replyContent,
          mode: currentMode,
          timestamp: "Just now",
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsReplying(false);
      },
      answerDepth === "fast" ? 400 : answerDepth === "deep" ? 1100 : 700,
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="relative w-full max-w-3xl bg-background">
      <div className="flex flex-col gap-3">
        {/* Message Transcript Viewport */}
        <div className="relative">
          <div
            ref={scrollViewportRef}
            onScroll={handleScroll}
            role="region"
            aria-label="Messages"
            tabIndex={0}
            className="max-h-[360px] overflow-y-auto rounded-3xl  p-4 outline-none transition-colors">
            <div
              role="log"
              aria-relevant="additions"
              aria-busy={isReplying}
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
                        ? "rounded-tr-xs bg-foreground text-background"
                        : "rounded-tl-xs border border-border bg-muted/40 text-foreground shadow-xs",
                    )}>
                    {msg.mode && (
                      <span
                        className={cn(
                          "mb-1.5 inline-block rounded-md py-0.5 text-[9px] uppercase tracking-wider font-semibold",
                          msg.role === "user"
                            ? "text-primary-foreground"
                            : "text-muted-foreground/70",
                        )}>
                        {msg.mode}
                      </span>
                    )}

                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="mb-2 flex flex-wrap gap-1">
                        {msg.attachments.map((name) => (
                          <span
                            key={name}
                            className={cn(
                              "rounded-md px-2 py-0.5 text-[10px]",
                              msg.role === "user"
                                ? "bg-primary-foreground/20 text-primary-foreground"
                                : "bg-muted text-muted-foreground",
                            )}>
                            {name}
                          </span>
                        ))}
                      </div>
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
                  <span className="px-1 text-[10px] text-muted-foreground/60">{msg.timestamp}</span>
                </div>
              ))}

              {isReplying && (
                <div className="flex max-w-[85%] items-center gap-2.5 rounded-2xl rounded-tl-xs border border-border bg-muted/40 px-4 py-2.5 text-muted-foreground text-xs shadow-xs animate-in fade-in duration-300">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-primary" />
                  </div>
                  <span>Synthesizing response...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Jump to latest button when reader scrolls away from live edge */}
          {!isAtBottom && (
            <div className="absolute right-4 bottom-3 z-10 animate-in fade-in zoom-in-95 duration-200">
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

        {/* Original Gradient AI Input Bar */}
        <div className="w-full  rounded-3xl border border-[#6366F1]/30 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] p-0.5">
          <div className="w-full rounded-[calc(1.5rem-2px)] bg-card p-4 backdrop-blur-xl">
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={3}
              className="w-full resize-none border-0 bg-transparent p-2 text-foreground placeholder:text-muted-foreground focus:outline-none"
              placeholder="Ask AI anything or type a prompt..."
            />

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple
              className="hidden"
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                  title="Add attachment"
                  aria-label="Add attachment">
                  <Plus className="size-4" strokeWidth={1.5} />
                </Button>

                {/* Answer Depth Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1.5 rounded-lg px-2.5 text-xs font-normal text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      title="Adjust answer depth">
                      <span className="font-medium capitalize text-foreground">{answerDepth}</span>
                      <ChevronDown className="size-3 text-muted-foreground/70" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    side="top"
                    className="w-56 rounded-xl p-1.5 shadow-lg">
                    <DropdownMenuLabel className="px-2 py-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Answer Depth
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {DEPTH_OPTIONS.map((opt) => {
                      const isSelected = answerDepth === opt.id;
                      return (
                        <DropdownMenuItem
                          key={opt.id}
                          onClick={() => setAnswerDepth(opt.id)}
                          className="flex cursor-pointer items-start justify-between rounded-lg px-2.5 py-2 text-xs">
                          <div className="flex flex-col gap-0.5">
                            <span
                              className={cn(
                                "font-medium",
                                isSelected ? "text-foreground" : "text-foreground/80",
                              )}>
                              {opt.label}
                            </span>
                            <span className="text-[10px] text-muted-foreground">
                              {opt.description}
                            </span>
                          </div>
                          {isSelected && <Check className="mt-0.5 size-3.5 text-primary" />}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <Button
                type="button"
                size="icon-sm"
                onClick={handleSend}
                aria-label="Send prompt"
                title="Send prompt">
                <ArrowUp className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
