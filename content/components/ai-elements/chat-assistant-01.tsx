/**
 * @title "AI Chatbot Workspace"
 * @description "Full-featured AI assistant with conversation history sidebar, model selector, expandable thought reasoning process, file attachments, and tactile prompt input."
 */
"use client";

import * as React from "react";
import {
  ArchiveIcon,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Mic,
  PanelLeftClose,
  PanelLeftOpen,
  Paperclip,
  Plus,
  Search,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { Claude, DeepSeek, Gemini, OpenAI } from "@lobehub/icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 101 109" fill="currentColor" {...props}>
    <path d="M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z" />
    <path d="M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z" />
    <polygon points="25.5 100.82 25.5 71.64 .56 86.23 25.5 100.82" />
  </svg>
);

interface Conversation {
  id: string;
  title: string;
  timestamp: string;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  thought?: string;
  attachments?: { name: string; size: string }[];
}

interface AiModel {
  id: string;
  name: string;
  provider: string;
  badge: string;
  icon: React.ComponentType<{ size?: string | number; className?: string }>;
}

const AI_MODELS: AiModel[] = [
  {
    id: "claude-3-5",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    badge: "Smartest",
    icon: Claude.Color,
  },
  { id: "gpt-4o", name: "GPT-4o", provider: "OpenAI", badge: "Fast", icon: OpenAI },
  {
    id: "gemini-1-5",
    name: "Gemini 1.5 Pro",
    provider: "Google",
    badge: "1M Context",
    icon: Gemini.Color,
  },
  {
    id: "deepseek-v3",
    name: "DeepSeek V3",
    provider: "DeepSeek",
    badge: "Open Weights",
    icon: DeepSeek.Color,
  },
];

const INITIAL_CONVERSATIONS: Conversation[] = [
  { id: "c1", title: "Q3 SaaS Pipeline Outreach", timestamp: "10m ago" },
  { id: "c2", title: "Ideal Customer Profile (ICP Q&A)", timestamp: "2h ago" },
  { id: "c3", title: "London Tutoring Center Leads", timestamp: "Yesterday" },
  { id: "c4", title: "Follow-up Email Sequence Draft", timestamp: "2d ago" },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "m1",
    role: "user",
    content:
      "Analyze the top SaaS prospects in our pipeline file and generate a personalized cold outreach email for the highest scoring lead.",
    attachments: [{ name: "pipeline_q3_leads.csv", size: "142 KB" }],
  },
  {
    id: "m2",
    role: "assistant",
    thought:
      "1. Parsed pipeline_q3_leads.csv: Found 24 accounts with ARR > $50k.\n2. Highest scoring account: Datavue Systems (Score: 94/100, Series B, hiring 4 SDRs).\n3. Core friction point identified: Fragmented outbound cadences across EMEA.\n4. Drafting tailored 3-step value prop with clear call-to-action.",
    content: `I've analyzed your lead file and identified **Datavue Systems** as your top prospect (Score: 94/100).

### Key Pipeline Highlights
- **Account**: Datavue Systems (Series B, 180 employees)
- **Signal**: Expanding sales footprint across EMEA with 4 open SDR roles
- **Score**: 94/100 lead qualification index

| Lead Name | Industry | ARR Estimate | Signal Match |
| :--- | :--- | :--- | :--- |
| Datavue Systems | Enterprise B2B | $12M | High (94%) |
| CloudSphere | FinTech | $8.5M | Medium (78%) |

Here is a tailored outreach email ready for review:

> **Subject**: Scaling Datavue's EMEA outbound pipeline
>
> *Hi Sarah,*
>
> *Saw that Datavue is expanding its sales team across EMEA with 4 new SDR roles. Most teams at this inflection point struggle with lead qualification latency across disjointed CRM pipelines.*
>
> *We built an automated agent workflow that pre-scores and enriches inbound accounts in under 3 minutes, giving your reps warm, actionable context before the first dial.*
>
> *Worth a 7-minute sync next Tuesday at 2 PM CET to take a quick peek?*
>
> *Best regards,*

You can also trigger automatic sync to HubSpot using the CLI:
\`\`\`bash
curl -X POST https://api.shadowui.dev/v1/enrich/sync -d '{"leadId":"dv_8492"}'
\`\`\``,
  },
];

const SUGGESTIONS = [
  "Define Ideal Customer Profile (ICP Q&A)",
  "Search tech companies in France",
  "Analyze prospect pipeline conversion",
  "Evaluate lead data quality & enrichment",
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

export default function ChatAssistant01() {
  const [conversations, setConversations] = React.useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = React.useState("c1");
  const [messages, setMessages] = React.useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = React.useState("");
  const [selectedModel, setSelectedModel] = React.useState<AiModel>(AI_MODELS[0]);
  const SelectedModelIcon = selectedModel.icon;
  const isMobile = useIsMobile();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isSending, setIsSending] = React.useState(false);
  const [attachedFiles, setAttachedFiles] = React.useState<{ name: string; size: string }[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const _messagesViewportRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setIsSidebarOpen(!isMobile);
  }, [isMobile]);

  const filteredConversations = React.useMemo(
    () => conversations.filter((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase())),
    [conversations, searchQuery],
  );

  const handleSendMessage = () => {
    if (isSending || (!inputText.trim() && attachedFiles.length === 0)) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: inputText.trim(),
      attachments: attachedFiles.length > 0 ? [...attachedFiles] : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setAttachedFiles([]);
    setIsSending(true);

    // Simulated assistant streaming response
    const streamId = `assistant-${Date.now()}`;
    const fullResponseContent = `Here is the response generated using **${selectedModel.name}** based on your request. Let me know if you would like me to refine the tone or add more data points!`;

    const assistantPlaceholder: Message = {
      id: streamId,
      role: "assistant",
      thought:
        "Synthesizing prompt context and matching against live enrichment knowledge base.\nIdentified relevant prospect parameters and generated structured recommendation.",
      content: "",
    };

    setTimeout(() => {
      setMessages((prev) => [...prev, assistantPlaceholder]);

      const tokens = fullResponseContent.split(" ");
      let tokenIndex = 0;

      const timer = setInterval(() => {
        tokenIndex += 2;
        const currentSlice = tokens.slice(0, tokenIndex).join(" ");
        setMessages((prev) =>
          prev.map((msg) => (msg.id === streamId ? { ...msg, content: currentSlice } : msg)),
        );

        if (tokenIndex >= tokens.length) {
          clearInterval(timer);
          setIsSending(false);
        }
      }, 35);
    }, 450);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isSending) {
        handleSendMessage();
      }
    }
  };

  const handleNewChat = () => {
    const newId = `c-${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title: "New Conversation",
      timestamp: "Just now",
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveChatId(newId);
    setMessages([]);
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  const handleDeleteConversation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeChatId === id) {
      const remaining = conversations.filter((c) => c.id !== id);
      if (remaining.length > 0) {
        setActiveChatId(remaining[0].id);
      } else {
        setMessages([]);
      }
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).map((f) => ({
        name: f.name,
        size: `${Math.round(f.size / 1024)} KB`,
      }));
      setAttachedFiles((prev) => [...prev, ...files]);
    }
  };

  return (
    <div className="bg-background relative mx-auto flex w-full overflow-hidden rounded-2xl sm:h-[780px]">
      {/* Mobile Drawer Backdrop */}
      {isMobile && isSidebarOpen && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsSidebarOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setIsSidebarOpen(false);
          }}
          className="absolute inset-0 z-20 bg-black/50 backdrop-blur-xs"
          aria-label="Close conversation sidebar"
        />
      )}

      {/* ── Left Sidebar (Desktop Static / Mobile Drawer) ── */}
      <aside
        className={cn(
          "rounded-xl transition-all duration-300 motion-reduce:transition-none",
          isMobile
            ? "bg-card text-card-foreground absolute inset-y-0 left-0 z-30 flex w-72 max-w-[85%] flex-col p-3 shadow-2xl"
            : "bg-muted/40 static flex w-64 shrink-0 flex-col p-3",
          isMobile && (isSidebarOpen ? "translate-x-0" : "pointer-events-none -translate-x-full"),
          !isMobile &&
            !isSidebarOpen &&
            "pointer-events-none w-0 overflow-hidden border-r-0 p-0 opacity-0",
        )}>
        {/* Sidebar Header */}
        <div className="flex flex-col items-center justify-between gap-2 pb-3">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setIsSidebarOpen(false)}
            className="self-end transition-transform active:scale-95"
            aria-label="Close sidebar">
            <PanelLeftClose className="size-3.5" />
          </Button>
          <Button
            onClick={handleNewChat}
            variant="outline"
            size="sm"
            className="border-border/60 bg-background/80 hover:bg-background w-full justify-start gap-2 font-normal transition-transform active:scale-[0.98]">
            <Plus className="text-foreground size-4" />
            <span>New Chat</span>
          </Button>
        </div>

        {/* Search Chats */}
        <div className="relative mb-3">
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 select-none"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations…"
            aria-label="Search conversations"
            autoComplete="off"
            spellCheck={false}
            className="pl-8"
          />
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto pr-1">
          <span className="text-muted-foreground mb-2 block px-2 text-[11px] font-medium tracking-wider uppercase">
            Recent Chats
          </span>
          <div className="space-y-1">
            {filteredConversations.map((conv) => {
              const isActive = activeChatId === conv.id;
              return (
                <div
                  key={conv.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setActiveChatId(conv.id);
                    if (isMobile) {
                      setIsSidebarOpen(false);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveChatId(conv.id);
                      if (isMobile) {
                        setIsSidebarOpen(false);
                      }
                    }
                  }}
                  className={cn(
                    "group focus-visible:ring-ring flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-xs transition-colors focus-visible:ring-1 focus-visible:outline-none",
                    isActive
                      ? "border-border/60 bg-background text-foreground border font-medium"
                      : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                  )}>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate">{conv.title}</span>
                    <span className="text-muted-foreground/70 text-[10px]">{conv.timestamp}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => handleDeleteConversation(conv.id, e)}
                    aria-label={`Delete conversation ${conv.title}`}
                    className="hover:text-destructive size-6 p-0 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 focus-visible:opacity-100 active:scale-90">
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ── Main Chat Area ── */}
      <main className="bg-background flex flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <div className="absolute top-2 left-2 z-10 flex items-center gap-2">
          {(isMobile || !isSidebarOpen) && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open conversation history"
              className="transition-transform active:scale-95">
              <PanelLeftOpen className="size-3.5" />
            </Button>
          )}
        </div>

        {/* Message Stream */}
        <MessageScrollerProvider
          autoScroll
          defaultScrollPosition="last-anchor"
          scrollPreviousItemPeek={48}
          className="min-h-0 flex-1">
          <MessageScroller className="h-full">
            <MessageScrollerViewport className="p-3 sm:p-6">
              <MessageScrollerContent ariaBusy={isSending} className="min-h-full">
                {messages.length === 0 ? (
                  /* Empty State */
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="border-border/70 bg-card text-card-foreground flex size-11 items-center justify-center rounded-xl border shadow-xs">
                      <Logo className="text-foreground size-6" />
                    </div>
                    <h2 className="text-foreground mt-4 text-2xl font-normal tracking-tight">
                      Ready when you are.
                    </h2>
                    <p className="text-muted-foreground mt-1 max-w-sm text-xs leading-relaxed">
                      Ask questions, enrich lead pipelines, or draft personalized emails. Whenever
                      inspiration strikes, I am right here.
                    </p>

                    {/* Suggestions */}
                    <div className="mt-6 flex max-w-lg flex-wrap justify-center gap-2">
                      {SUGGESTIONS.map((text) => (
                        <Button
                          key={text}
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setInputText(text);
                          }}
                          className="border-border/60 bg-muted/30 text-foreground hover:border-border hover:bg-muted/60 h-auto rounded-md px-3 py-1.5 text-[11px] transition-transform active:scale-[0.98]">
                          {text}
                        </Button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <MessageScrollerItem
                        key={message.id}
                        messageId={message.id}
                        scrollAnchor={message.role === "user"}
                        className={cn(
                          "flex w-full flex-col",
                          message.role === "user" ? "items-end" : "items-stretch",
                        )}>
                        {/* User Message */}
                        {message.role === "user" && (
                          <div className="bg-muted text-foreground max-w-[85%] rounded-xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[75%]">
                            {message.attachments && message.attachments.length > 0 && (
                              <div className="mb-2 flex flex-wrap gap-1.5">
                                {message.attachments.map((att) => (
                                  <span
                                    key={att.name}
                                    className="border-border/60 bg-background/80 flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px]">
                                    <FileText className="text-muted-foreground size-3" />
                                    <span>{att.name}</span>
                                    <span className="text-muted-foreground">({att.size})</span>
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="whitespace-pre-wrap">{message.content}</p>
                          </div>
                        )}

                        {/* Assistant Message */}
                        {message.role === "assistant" && (
                          <div className="group text-foreground relative w-full space-y-2 text-sm leading-relaxed">
                            {/* Thought Process Dropdown */}
                            {message.thought && (
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="border-border/40 bg-muted/25 text-muted-foreground hover:bg-muted/50 hover:text-foreground h-7 gap-1.5 rounded-md border px-2.5 text-xs font-normal transition-transform active:scale-[0.98]">
                                    <span className="bg-muted-foreground/50 size-1.5 rounded-full" />
                                    <span className="font-sans text-xs font-medium tracking-tight">
                                      Thought Process
                                    </span>
                                    <ChevronDown className="text-muted-foreground/70 size-3" />
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent
                                  align="start"
                                  side="bottom"
                                  sideOffset={4}
                                  className="border-border/70 bg-popover/95 w-80 max-w-[90vw] origin-top-left rounded-xl border p-3 shadow-md backdrop-blur-md sm:w-96">
                                  <div className="mb-2 flex items-center justify-between pb-1.5 font-sans">
                                    <span className="text-foreground text-xs font-medium">
                                      Reasoning Process
                                    </span>
                                    <span className="text-muted-foreground text-[10px]">
                                      Model Trace
                                    </span>
                                  </div>
                                  <div className="text-muted-foreground/90 max-h-52 overflow-y-auto font-sans text-[11.5px] leading-relaxed whitespace-pre-wrap">
                                    {message.thought}
                                  </div>
                                </PopoverContent>
                              </Popover>
                            )}

                            {/* Main Message Content */}
                            <div className="text-foreground w-full rounded-xl bg-transparent px-1 py-1">
                              <div className="typeset typeset-chat w-full max-w-none text-sm">
                                <MarkdownContent content={message.content} />
                              </div>

                              {/* Message Action Footer */}
                              <div className="mt-3 flex items-center justify-end pt-2">
                                <Button
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => handleCopy(message.content, message.id)}
                                  aria-label={
                                    copiedId === message.id
                                      ? "Copied response to clipboard"
                                      : "Copy response"
                                  }
                                  title={copiedId === message.id ? "Copied" : "Copy response"}
                                  className="transition-transform active:scale-90">
                                  {copiedId === message.id ? (
                                    <Check className="size-3 text-emerald-500" />
                                  ) : (
                                    <Copy className="size-3" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </MessageScrollerItem>
                    ))}

                    {isSending && (
                      <MessageScrollerItem
                        messageId="sending-indicator"
                        className="flex items-center px-1 py-1">
                        <p className="shimmer text-muted-foreground text-xs">Thinking&hellip;</p>
                      </MessageScrollerItem>
                    )}
                  </div>
                )}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>

        {/* ── Tactile Chat Input Area ── */}
        <div className="p-3 pt-0 sm:p-4 sm:pt-0">
          <div className="border-border/60 bg-muted/30 focus-within:border-border/90 focus-within:ring-ring/20 dark:border-border dark:bg-muted/20 relative rounded-xl border p-3 shadow-xs backdrop-blur-xl transition-[border-color,box-shadow] focus-within:ring-1">
            {/* Attachment preview chips */}
            {attachedFiles.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1.5">
                {attachedFiles.map((file, idx) => (
                  <span
                    key={file.name + idx}
                    className="border-border/60 bg-background flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px]">
                    <FileText className="text-muted-foreground size-3" />
                    <span className="max-w-[150px] truncate">{file.name}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label={`Remove attachment ${file.name}`}
                      className="hover:text-destructive size-4 p-0 transition-transform active:scale-90">
                      <X className="size-3" />
                    </Button>
                  </span>
                ))}
              </div>
            )}

            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileAttach}
              multiple
              className="hidden"
              aria-label="Upload file attachments"
              tabIndex={-1}
            />

            {/* Input Textarea */}
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
              name="prompt"
              aria-label="Ask assistant or draft prompt"
              autoComplete="off"
              placeholder="Draft an outreach email, analyze a lead file, or ask anything…"
              className="text-foreground placeholder:text-muted-foreground/60 w-full resize-none border-0 bg-transparent px-2 outline-none focus:ring-0"
            />

            {/* Actions Bar */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2">
              {/* Left Actions */}
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach lead files or briefs"
                  aria-label="Attach files"
                  className="border-border/60 bg-background hover:bg-background/80 size-8 transition-transform active:scale-95">
                  <Paperclip className="text-muted-foreground size-3.5" />
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="border-border/60 bg-background hover:bg-background/80 h-8 gap-1.5 px-3 text-xs font-normal transition-transform active:scale-[0.98]">
                  <ArchiveIcon className="text-muted-foreground size-3.5" />
                  <span>Tools</span>
                </Button>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2">
                {/* Model Selector Popover */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border/60 bg-background hover:bg-muted/40 h-8 gap-1.5 px-2.5 text-xs font-normal shadow-2xs transition-transform active:scale-[0.98]">
                      <SelectedModelIcon size={14} />
                      <span className="text-foreground font-medium">{selectedModel.name}</span>
                      <ChevronDown className="text-muted-foreground/70 size-3" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="end"
                    side="top"
                    className="w-64 max-w-[calc(100vw-2rem)] origin-bottom-right p-2 shadow-lg">
                    <div className="text-muted-foreground mb-1.5 px-2 text-[11px] font-medium tracking-wider uppercase">
                      Select Model
                    </div>
                    <div className="space-y-1">
                      {AI_MODELS.map((model) => {
                        const isSelected = selectedModel.id === model.id;
                        const ModelIcon = model.icon;
                        return (
                          <div
                            key={model.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelectedModel(model)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedModel(model);
                              }
                            }}
                            className={cn(
                              "focus-visible:ring-ring flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-xs transition-colors focus-visible:ring-1 focus-visible:outline-none",
                              isSelected
                                ? "bg-muted text-foreground font-medium"
                                : "hover:bg-muted/50",
                            )}>
                            <div className="flex items-center gap-2.5">
                              <div className="bg-muted/60 flex size-6 shrink-0 items-center justify-center rounded-md">
                                <ModelIcon size={14} />
                              </div>
                              <div>
                                <div className="text-foreground">{model.name}</div>
                                <div className="text-muted-foreground text-[10px]">
                                  {model.provider}
                                </div>
                              </div>
                            </div>
                            {isSelected ? (
                              <Check className="text-primary size-3.5" />
                            ) : (
                              <Badge
                                variant="outline"
                                className="border-border/60 text-muted-foreground rounded-md py-0 text-[10px]">
                                {model.badge}
                              </Badge>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </PopoverContent>
                </Popover>

                {isSending ? (
                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => setIsSending(false)}
                    aria-label="Stop generating response"
                    className="size-8 transition-transform active:scale-95">
                    <Square className="size-3.5 fill-current" />
                  </Button>
                ) : !inputText.trim() && attachedFiles.length === 0 ? (
                  <Button
                    size="icon"
                    variant="outline"
                    aria-label="Voice input"
                    title="Voice input"
                    className="border-border/60 bg-background hover:bg-background/80 size-8 transition-transform active:scale-95">
                    <Mic className="text-muted-foreground size-4" />
                  </Button>
                ) : (
                  /* Tactile Primary Button with bottom reflection line */
                  <Button
                    size="icon"
                    onClick={handleSendMessage}
                    aria-label="Send message"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 relative size-8 overflow-hidden shadow-xs transition-transform active:scale-95">
                    <span className="absolute bottom-0 -z-10 h-2 w-full rotate-8 bg-white/20 blur-xs" />
                    <ArrowUp className="size-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
