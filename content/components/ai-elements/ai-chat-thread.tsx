/**
 * @title "Interactive Chat Thread"
 * @description "AI prompt chat layout with suggestion cards, model switcher controls, and prompt textarea."
 */
"use client";

import * as React from "react";
import {
  ArchiveIcon,
  ArrowRight,
  ArrowUp,
  AudioLinesIcon,
  Check,
  Code,
  Copy,
  Database,
  Globe,
  Layout,
  PaperclipIcon,
  SendHorizontal,
  ZapIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AiModelSelector from "./ai-model-selector";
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
  const streamingIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    return () => {
      if (streamingIntervalRef.current) {
        clearInterval(streamingIntervalRef.current);
      }
    };
  }, []);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const submitMessage = (textToSend: string, customResponse?: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    if (streamingIntervalRef.current) {
      clearInterval(streamingIntervalRef.current);
      streamingIntervalRef.current = null;
    }

    const userMessage: ThreadMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setIsTyping(true);

    const fullResponse =
      customResponse ||
      `I generated an interface plan for "${trimmed}":\n\n- Verified component tokens against warm OKLCH palette\n- Layout configured for responsive container wrapping\n- Added keyboard navigable focus states\n- Bound headless \`MessageScroller\` primitives for anchored turns`;

    setTimeout(() => {
      const assistantId = `a-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: "",
          timestamp: "Just now",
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
            prev.map((m) => (m.id === assistantId ? { ...m, content: currentText } : m)),
          );
        } else {
          if (streamingIntervalRef.current) {
            clearInterval(streamingIntervalRef.current);
            streamingIntervalRef.current = null;
          }
          setIsTyping(false);
        }
      }, 35);
    }, 350);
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
              className="relative min-h-0 flex-1 overflow-hidden rounded-xl p-0 outline-none">
              <MessageScrollerProvider autoScroll defaultScrollPosition="last-anchor">
                <MessageScroller className="relative h-full min-h-0">
                  <MessageScrollerViewport className="h-full">
                    <MessageScrollerContent className="flex flex-col gap-3 p-4">
                      {messages.map((msg) => (
                        <MessageScrollerItem
                          key={msg.id}
                          scrollAnchor={msg.role === "user"}
                          className={
                            msg.role === "user"
                              ? "flex flex-col items-end gap-1"
                              : "flex flex-col items-start gap-1"
                          }>
                          {msg.role === "user" ? (
                            <>
                              <div className="bg-primary text-primary-foreground max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[75%]">
                                <p className="break-words whitespace-pre-wrap">{msg.content}</p>
                              </div>
                              <div className="text-muted-foreground/60 flex items-center gap-1.5 px-1">
                                <span className="text-[10px]">{msg.timestamp}</span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => handleCopy(msg.content, msg.id)}
                                  className="text-muted-foreground hover:text-foreground size-6"
                                  aria-label="Copy prompt">
                                  {copiedId === msg.id ? (
                                    <Check className="size-3 text-emerald-500" />
                                  ) : (
                                    <Copy className="size-3" />
                                  )}
                                </Button>
                              </div>
                            </>
                          ) : (
                            <div className="w-fit max-w-[88%] min-w-[120px] sm:max-w-[85%]">
                              <div className="text-foreground w-full rounded-2xl bg-transparent px-1 py-1 text-sm leading-relaxed">
                                <div className="typeset typeset-chat max-w-none text-sm text-inherit [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                                  <MarkdownContent content={msg.content} />
                                </div>
                              </div>
                              <div className="text-muted-foreground/60 mt-1 flex items-center justify-between px-1">
                                <span className="text-[10px]">{msg.timestamp}</span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => handleCopy(msg.content, msg.id)}
                                  className="text-muted-foreground hover:text-foreground size-6"
                                  aria-label="Copy response">
                                  {copiedId === msg.id ? (
                                    <Check className="size-3" />
                                  ) : (
                                    <Copy className="size-3" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          )}
                        </MessageScrollerItem>
                      ))}

                      {isTyping && messages[messages.length - 1]?.role === "user" && (
                        <div className="flex w-max max-w-[85%] items-center px-1 py-1">
                          <p className="shimmer text-muted-foreground text-xs">
                            Generating response&hellip;
                          </p>
                        </div>
                      )}
                    </MessageScrollerContent>
                  </MessageScrollerViewport>
                  <MessageScrollerButton />
                </MessageScroller>
              </MessageScrollerProvider>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prompt Input Box */}
        <div className="border-border bg-muted/40 mt-auto w-full rounded-xl border p-3 sm:p-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitMessage(prompt);
              }
            }}
            className="text-foreground placeholder:text-muted-foreground min-h-24 w-full resize-none border-0 bg-transparent p-2 text-sm outline-none focus:ring-0"
            placeholder="Type here your prompt..."
          />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                size="icon-sm"
                variant="outline"
                className="bg-card text-foreground hover:bg-card/80 hover:text-foreground text-xs shadow-2xs">
                <PaperclipIcon className="size-3.5" />
              </Button>
              <AiModelSelector />
              <Button
                type="button"
                size="icon-sm"
                variant="outline"
                className="bg-card text-foreground hover:bg-card/80 hover:text-foreground text-xs shadow-2xs">
                <Globe className="size-3.5" />
              </Button>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className=""
                onClick={() => submitMessage(prompt)}
                aria-label="Submit prompt">
                <AudioLinesIcon />
              </Button>
              <Button
                type="button"
                variant="default"
                size="icon-sm"
                className=""
                onClick={() => submitMessage(prompt)}
                aria-label="Submit prompt">
                <ArrowUp />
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
              className="bg-card/60 overflow-hidden rounded-xl">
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
                        className="group text-muted-foreground hover:bg-muted/80 hover:text-foreground h-auto w-full items-center justify-start gap-3 rounded-xl p-3 text-left text-xs font-normal whitespace-normal transition-all active:scale-[0.98]">
                        <div className="bg-muted/60 flex size-7 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105">
                          {suggestion.icon}
                        </div>
                        <span className="text-foreground flex-1 font-medium">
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
