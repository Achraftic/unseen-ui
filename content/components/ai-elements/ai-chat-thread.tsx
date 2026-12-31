/**
 * @title "AI Chat Thread"
 * @description "AI prompt chat layout with suggestion cards, model switcher controls, and prompt textarea."
 */
"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUp,
  AudioLinesIcon,
  Check,
  Code,
  Copy,
  Database,
  FileText,
  Globe,
  Layout,
  PaperclipIcon,
  Square,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AiModelSelector, { AI_MODELS, type AiModel } from "./ai-model-selector";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { cn } from "@/lib/utils";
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
  attachments?: string[];
  webSearch?: boolean;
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
          <div className="my-2 overflow-x-auto">
            <table className="w-full text-left text-xs">{children}</table>
          </div>
        ),
      }}>
      {content}
    </ReactMarkdown>
  );
}

export default function AiChatThread() {
  const [prompt, setPrompt] = React.useState("");
  const [messages, setMessages] = React.useState<ThreadMessage[]>([]);
  const [isTyping, setIsTyping] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [attachments, setAttachments] = React.useState<File[]>([]);
  const [webSearchEnabled, setWebSearchEnabled] = React.useState(false);
  const [isListening, setIsListening] = React.useState(false);
  const [selectedModel, setSelectedModel] = React.useState<AiModel>(AI_MODELS[1]);
  const [effort, setEffort] = React.useState<string>("Medium");
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const streamingIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const typingTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const voiceTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const stopStreaming = React.useCallback(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }
    if (streamingIntervalRef.current) {
      clearInterval(streamingIntervalRef.current);
      streamingIntervalRef.current = null;
    }
    setIsTyping(false);
  }, []);

  React.useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      if (streamingIntervalRef.current) clearInterval(streamingIntervalRef.current);
      if (voiceTimeoutRef.current) clearTimeout(voiceTimeoutRef.current);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files ?? []);
    if (selectedFiles.length > 0) {
      setAttachments((prev) => [...prev, ...selectedFiles]);
    }
    e.target.value = "";
  };

  const handleRemoveAttachment = (indexToRemove: number) => {
    setAttachments((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleToggleVoice = () => {
    if (isListening) {
      if (voiceTimeoutRef.current) {
        clearTimeout(voiceTimeoutRef.current);
        voiceTimeoutRef.current = null;
      }
      setIsListening(false);
      return;
    }

    setIsListening(true);
    voiceTimeoutRef.current = setTimeout(() => {
      setPrompt((prev) =>
        prev.trim()
          ? `${prev.trim()} Build a responsive dashboard card`
          : "Build a responsive dashboard card",
      );
      setIsListening(false);
      voiceTimeoutRef.current = null;
    }, 1200);
  };

  const submitMessage = (textToSend: string, customResponse?: string) => {
    const trimmed = textToSend.trim();
    const attachedNames = attachments.map((file) => file.name);
    if ((!trimmed && attachedNames.length === 0) || isTyping) return;

    if (voiceTimeoutRef.current) {
      clearTimeout(voiceTimeoutRef.current);
      voiceTimeoutRef.current = null;
    }
    setIsListening(false);
    stopStreaming();

    const displayPrompt = trimmed || `Shared ${attachedNames.length} file(s)`;
    const userMessage: ThreadMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: displayPrompt,
      timestamp: "Just now",
      attachments: attachedNames.length > 0 ? attachedNames : undefined,
      webSearch: webSearchEnabled || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setAttachments([]);
    setIsTyping(true);

    const contextNotes: string[] = [
      `Model: **${selectedModel.name}** (${effort} effort)`,
      webSearchEnabled ? "Web search: **Enabled** (live sources checked)" : "",
      attachedNames.length > 0 ? `Attached: \`${attachedNames.join("`, `")}\`` : "",
    ].filter(Boolean);

    const fullResponse =
      customResponse ||
      `I generated an interface plan for "${displayPrompt}":\n\n- ${contextNotes.join("\n- ")}\n- Verified component tokens against warm OKLCH palette\n- Layout configured for responsive container wrapping\n- Added keyboard navigable focus states`;

    typingTimeoutRef.current = setTimeout(() => {
      typingTimeoutRef.current = null;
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
          height: messages.length > 0 ? "90dvh" : "auto",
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
                              <div className="bg-primary text-primary-foreground max-w-[90%] min-w-0 rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed sm:max-w-[75%] sm:px-4">
                                <p className="break-words whitespace-pre-wrap [overflow-wrap:anywhere]">
                                  {msg.content}
                                </p>
                                {(msg.attachments?.length || msg.webSearch) && (
                                  <div className="mt-2 flex flex-wrap gap-1.5">
                                    {msg.attachments?.map((fileName) => (
                                      <span
                                        key={fileName}
                                        className="bg-primary-foreground/15 inline-flex max-w-full min-w-0 items-center gap-1 rounded-md px-2 py-0.5 text-[11px]">
                                        <FileText className="size-3 shrink-0" />
                                        <span className="max-w-36 truncate">{fileName}</span>
                                      </span>
                                    ))}
                                    {msg.webSearch && (
                                      <span className="bg-primary-foreground/15 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px]">
                                        <Globe className="size-3" />
                                        Web search
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                              <div className="text-muted-foreground flex items-center gap-1.5 px-1">
                                <span className="text-xs tabular-nums">{msg.timestamp}</span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => handleCopy(msg.content, msg.id)}
                                  className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground size-6"
                                  aria-label="Copy prompt">
                                  {copiedId === msg.id ? (
                                    <Check className="text-foreground size-3" />
                                  ) : (
                                    <Copy className="size-3" />
                                  )}
                                </Button>
                              </div>
                            </>
                          ) : (
                            <div className="w-fit max-w-full min-w-0 sm:max-w-[85%]">
                              <div className="text-foreground w-full rounded-2xl bg-transparent px-1 py-1 text-sm leading-relaxed">
                                <div className="[&>code]:bg-muted [&>pre]:bg-muted max-w-none space-y-2 text-sm leading-relaxed text-inherit [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&>code]:rounded-sm [&>code]:px-1 [&>code]:py-0.5 [&>code]:font-mono [&>code]:text-xs [&>ol]:list-decimal [&>ol]:space-y-1 [&>ol]:pl-5 [&>p]:mb-2 [&>p:last-child]:mb-0 [&>pre]:overflow-x-auto [&>pre]:rounded-lg [&>pre]:p-3 [&>strong]:font-medium [&>ul]:list-disc [&>ul]:space-y-1 [&>ul]:pl-5">
                                  <MarkdownContent content={msg.content} />
                                </div>
                              </div>
                              <div className="text-muted-foreground mt-1 flex items-center justify-between px-1">
                                <span className="text-xs tabular-nums">{msg.timestamp}</span>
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
                          <p className="text-muted-foreground text-xs">Generating response...</p>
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
        <div className="bg-secondary dark:bg-sidebar dark:ring-foreground/12 mt-auto w-full rounded-2xl p-3 shadow-none sm:p-4 dark:ring-1">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileChange}
            className="hidden"
            aria-label="Attach files"
          />

          {attachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5 px-1">
              {attachments.map((file, index) => (
                <div
                  key={`${file.name}-${file.lastModified}-${index}`}
                  className="bg-card text-foreground inline-flex items-center gap-1.5 rounded-lg py-1 pr-1 pl-2.5 text-xs">
                  <FileText className="text-muted-foreground size-3.5 shrink-0" />
                  <span className="max-w-44 truncate">{file.name}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => handleRemoveAttachment(index)}
                    aria-label={`Remove ${file.name}`}
                    className="text-muted-foreground hover:text-foreground size-5 rounded-md">
                    <X className="size-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitMessage(prompt);
              }
            }}
            className="text-foreground placeholder:text-muted-foreground min-h-24 w-full resize-none border-0 bg-transparent p-2 text-sm outline-none focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:outline-none"
            placeholder={isListening ? "Listening for your prompt..." : "Type here your prompt..."}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Attach files"
                title="Attach files"
                className="bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 size-9 shrink-0 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:size-8 dark:ring-1">
                <PaperclipIcon aria-hidden="true" className="size-4" />
              </Button>
              <div className="min-w-0 max-w-full">
                <AiModelSelector
                  selectedModel={selectedModel}
                  onSelectModel={setSelectedModel}
                  effort={effort}
                  onSelectEffort={setEffort}
                  side="top"
                  align="start"
                />
              </div>
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                onClick={() => setWebSearchEnabled((prev) => !prev)}
                aria-pressed={webSearchEnabled}
                aria-label={webSearchEnabled ? "Disable web search" : "Enable web search"}
                title={webSearchEnabled ? "Web search enabled" : "Enable web search"}
                className={cn(
                  "size-9 shrink-0 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:size-8",
                  webSearchEnabled
                    ? "bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/90"
                    : "bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 dark:ring-1",
                )}>
                <Globe aria-hidden="true" className="size-4" />
              </Button>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-1.5">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={handleToggleVoice}
                aria-pressed={isListening}
                aria-label={isListening ? "Stop voice input" : "Start voice input"}
                title={isListening ? "Stop voice input" : "Voice input"}
                className={cn(
                  "size-9 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:size-8",
                  isListening
                    ? "bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/90"
                    : "bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 dark:ring-1",
                )}>
                <AudioLinesIcon aria-hidden="true" className="size-4" />
              </Button>
              {isTyping ? (
                <Button
                  type="button"
                  size="icon-sm"
                  onClick={stopStreaming}
                  aria-label="Stop generating"
                  title="Stop generating"
                  className="bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/90 size-9 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:size-8">
                  <Square aria-hidden="true" className="size-3 fill-current" />
                </Button>
              ) : (
                <Button
                  type="button"
                  size="icon-sm"
                  disabled={!prompt.trim() && attachments.length === 0}
                  onClick={() => submitMessage(prompt)}
                  aria-label="Submit prompt"
                  title="Send prompt"
                  className="bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/90 size-9 rounded-lg shadow-none transition-[color,background-color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:size-8">
                  <ArrowUp aria-hidden="true" className="size-4" />
                </Button>
              )}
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
                        className="group text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground h-auto w-full items-center justify-start gap-3 rounded-xl p-3 text-left text-xs font-normal whitespace-normal transition-colors duration-150">
                        <div className="bg-secondary flex size-7 shrink-0 items-center justify-center rounded-lg">
                          {suggestion.icon}
                        </div>
                        <span className="text-foreground flex-1 font-medium">
                          {suggestion.text}
                        </span>
                        <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-[transform,opacity] duration-150 group-hover:translate-x-0 group-hover:opacity-100" />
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
