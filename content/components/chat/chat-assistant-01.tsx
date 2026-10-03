/**
 * @title "AI Chatbot Workspace"
 * @description "Full-featured AI assistant with conversation history sidebar, model selector, expandable thought reasoning process, file attachments, and tactile prompt input."
 */
"use client";

import * as React from "react";
import {
  ArchiveIcon,
  Check,
  ChevronDown,
  Copy,
  FileText,
  History,
  Mic,
  Paperclip,
  Plus,
  Search,
  SendHorizontal,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { Claude, DeepSeek, Gemini, OpenAI } from "@lobehub/icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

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

function parseInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(text);

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={`b-${match.index}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(<em key={`i-${match.index}`}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(<code key={`c-${match.index}`}>{token.slice(1, -1)}</code>);
    }
    lastIndex = regex.lastIndex;
    match = regex.exec(text);
  }
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  return parts.length > 0 ? parts : [text];
}

function MarkdownContent({ content }: { content: string }) {
  const elements = React.useMemo(() => {
    const codeBlockRegex = /```(?:(\w+)?\n)?([\s\S]*?)```/g;
    const segments: Array<{ type: "code" | "text"; lang?: string; content: string }> = [];
    let lastIdx = 0;
    let match: RegExpExecArray | null = codeBlockRegex.exec(content);

    while (match !== null) {
      if (match.index > lastIdx) {
        segments.push({ type: "text", content: content.substring(lastIdx, match.index) });
      }
      segments.push({
        type: "code",
        lang: match[1] || "",
        content: match[2].trim(),
      });
      lastIdx = codeBlockRegex.lastIndex;
      match = codeBlockRegex.exec(content);
    }
    if (lastIdx < content.length) {
      segments.push({ type: "text", content: content.substring(lastIdx) });
    }

    const items: React.ReactNode[] = [];
    let keyIdx = 0;

    for (const seg of segments) {
      if (seg.type === "code") {
        items.push(
          <pre key={`code-${keyIdx++}`}>
            <code>{seg.content}</code>
          </pre>,
        );
        continue;
      }

      const chunks = seg.content.split(/\n\n+/);
      for (const rawChunk of chunks) {
        const chunk = rawChunk.trim();
        if (!chunk) continue;

        if (chunk.includes("|")) {
          const lines = chunk
            .split("\n")
            .map((l) => l.trim())
            .filter((l) => l.startsWith("|") && l.endsWith("|"));
          if (lines.length >= 2) {
            const parseRow = (row: string) =>
              row
                .split("|")
                .slice(1, -1)
                .map((c) => c.trim());
            const headers = parseRow(lines[0]);
            const isSeparator = /^\|[\s\-:|]+\|$/.test(lines[1]);
            const dataRows = (isSeparator ? lines.slice(2) : lines.slice(1)).map(parseRow);
            items.push(
              <div key={`tbl-scroll-${keyIdx++}`} className="typeset-scroll">
                <table>
                  <thead>
                    <tr>
                      {headers.map((h, hIdx) => (
                        <th key={hIdx}>{parseInline(h)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dataRows.map((r, rIdx) => (
                      <tr key={rIdx}>
                        {r.map((c, cIdx) => (
                          <td key={cIdx}>{parseInline(c)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>,
            );
            continue;
          }
        }

        if (chunk.startsWith("### ")) {
          items.push(<h3 key={`h3-${keyIdx++}`}>{parseInline(chunk.slice(4))}</h3>);
        } else if (chunk.startsWith("## ")) {
          items.push(<h2 key={`h2-${keyIdx++}`}>{parseInline(chunk.slice(3))}</h2>);
        } else if (chunk.startsWith("# ")) {
          items.push(<h1 key={`h1-${keyIdx++}`}>{parseInline(chunk.slice(2))}</h1>);
        } else if (chunk.startsWith("> ")) {
          const bqLines = chunk
            .split("\n")
            .map((l) => l.replace(/^>\s?/, ""))
            .join("\n");
          items.push(
            <blockquote key={`bq-${keyIdx++}`}>
              <p>{parseInline(bqLines)}</p>
            </blockquote>,
          );
        } else if (
          chunk.split("\n").every((l) => l.trim().startsWith("- ") || l.trim().startsWith("* "))
        ) {
          const listItems = chunk.split("\n").map((l) => l.trim().replace(/^[-*]\s+/, ""));
          items.push(
            <ul key={`ul-${keyIdx++}`}>
              {listItems.map((item, liIdx) => (
                <li key={liIdx}>{parseInline(item)}</li>
              ))}
            </ul>,
          );
        } else {
          const lines = chunk.split("\n");
          items.push(
            <p key={`p-${keyIdx++}`}>
              {lines.map((line, lIdx) => (
                <React.Fragment key={lIdx}>
                  {lIdx > 0 && <br />}
                  {parseInline(line)}
                </React.Fragment>
              ))}
            </p>,
          );
        }
      }
    }

    return items;
  }, [content]);

  return <>{elements}</>;
}

export default function ChatAssistant01() {
  const [conversations, setConversations] = React.useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = React.useState("c1");
  const [messages, setMessages] = React.useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = React.useState("");
  const [selectedModel, setSelectedModel] = React.useState<AiModel>(AI_MODELS[0]);
  const SelectedModelIcon = selectedModel.icon;
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isSending, setIsSending] = React.useState(false);
  const [attachedFiles, setAttachedFiles] = React.useState<{ name: string; size: string }[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const filteredConversations = conversations.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSendMessage = () => {
    if (!inputText.trim() && attachedFiles.length === 0) return;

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

    // Simulated assistant response with thought block
    setTimeout(() => {
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        thought:
          "Synthesizing prompt context and matching against live enrichment knowledge base.\nIdentified relevant prospect parameters and generated structured recommendation.",
        content: `Here is the response generated using **${selectedModel.name}** based on your request. Let me know if you would like me to refine the tone or add more data points!`,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsSending(false);
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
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
    setIsSidebarOpen(false);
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
    <div className="relative mx-auto flex h-[600px] max-h-[85vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-border/80 bg-background sm:h-[680px]">
      {/* Mobile Drawer Backdrop */}
      {isSidebarOpen && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => setIsSidebarOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setIsSidebarOpen(false);
          }}
          className="fixed inset-0 z-20 bg-black/40 backdrop-blur-xs md:hidden"
          aria-label="Close conversation sidebar"
        />
      )}

      {/* ── Left Sidebar (Desktop & Mobile Drawer) ── */}
      <aside
        className={cn(
          "absolute inset-y-0 left-0 z-30 flex w-72 max-w-[85vw] flex-col border-border/60 border-r bg-muted/40 p-3 backdrop-blur-xl transition-transform duration-300 md:static md:translate-x-0",
          isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0",
        )}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between pb-3">
          <Button
            onClick={handleNewChat}
            variant="outline"
            size="sm"
            className="w-full justify-start gap-2  border-border/60 bg-background/80 font-normal hover:bg-background">
            <Plus className="size-4 text-foreground" />
            <span>New Chat</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(false)}
            className="ml-1 size-8  md:hidden">
            <X className="size-4" />
          </Button>
        </div>

        {/* Search Chats */}
        <div className="relative mb-3">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 select-none text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="pl-8"
          />
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto pr-1">
          <span className="mb-2 block px-2 font-medium text-[11px] text-muted-foreground uppercase tracking-wider">
            Recent Chats
          </span>
          <div className="space-y-1">
            {filteredConversations.map((conv) => {
              const isActive = activeChatId === conv.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    setActiveChatId(conv.id);
                    setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "group flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-xs transition-colors",
                    isActive
                      ? "border border-border/60 bg-background font-medium text-foreground "
                      : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                  )}>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate">{conv.title}</span>
                    <span className="text-[10px] text-muted-foreground/70">{conv.timestamp}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => handleDeleteConversation(conv.id, e)}
                    className="size-6 p-0 opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100">
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ── Main Chat Area ── */}
      <main className="flex flex-1 flex-col overflow-hidden bg-background">
        {/* Top Navbar */}
        <header className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(true)}
              className="size-8 rounded-lg md:hidden">
              <History className="size-4" />
            </Button>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500/80" />
              <span className="font-medium text-foreground text-sm">Assistant</span>
            </div>
          </div>
        </header>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 ? (
            /* Empty State */
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex size-11 items-center justify-center rounded-xl border border-border/70 bg-card shadow-xs">
                <span className="font-medium font-serif text-foreground text-lg">S</span>
              </div>
              <h2 className="mt-4 font-normal text-2xl text-foreground tracking-tight">
                Ready when you are.
              </h2>
              <p className="mt-1 max-w-sm text-muted-foreground text-xs leading-relaxed">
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
                    className="h-auto rounded-md border-border/60 bg-muted/30 px-3 py-1.5 text-[11px] text-foreground hover:border-border hover:bg-muted/60">
                    {text}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex w-full flex-col",
                    message.role === "user" ? "items-end" : "items-stretch",
                  )}>
                  {/* User Message */}
                  {message.role === "user" && (
                    <div className="max-w-[85%] rounded-xl bg-muted px-4 py-2.5 text-foreground text-sm leading-relaxed sm:max-w-[75%]">
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mb-2 flex flex-wrap gap-1.5">
                          {message.attachments.map((att) => (
                            <span
                              key={att.name}
                              className="flex items-center gap-1.5 rounded-md border border-border/60 bg-background/80 px-2 py-1 text-[11px]">
                              <FileText className="size-3 text-muted-foreground" />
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
                    <div className="group relative w-full space-y-2 text-foreground text-sm leading-relaxed">
                      {/* Thought Process Dropdown (Floating Popover overlay - does not shift or push chat message) */}
                      {message.thought && (
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 gap-1.5 rounded-md border border-border/40 bg-muted/25 px-2.5 font-normal text-muted-foreground text-xs hover:bg-muted/50 hover:text-foreground">
                              <span className="size-1.5 rounded-full bg-muted-foreground/50" />
                              <span className="font-medium font-sans text-xs tracking-tight">
                                Thought Process
                              </span>
                              <ChevronDown className="size-3 text-muted-foreground/70" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            align="start"
                            side="bottom"
                            sideOffset={4}
                            className="w-80 max-w-[90vw] rounded-xl border border-border/70 bg-popover/95 p-3 shadow-md backdrop-blur-md sm:w-96">
                            <div className="mb-2 flex items-center justify-between pb-1.5 font-sans">
                              <span className="font-medium text-foreground text-xs">
                                Reasoning Process
                              </span>
                              <span className="text-[10px] text-muted-foreground">Model Trace</span>
                            </div>
                            <div className="max-h-52 overflow-y-auto whitespace-pre-wrap font-sans text-[11.5px] text-muted-foreground/90 leading-relaxed">
                              {message.thought}
                            </div>
                          </PopoverContent>
                        </Popover>
                      )}

                      {/* Main Message Content */}
                      <div className="w-full rounded-xl border border-border/40 bg-card/60 p-4">
                        <div className="typeset typeset-docs w-full max-w-none">
                          <MarkdownContent content={message.content} />
                        </div>

                        {/* Message Action Footer */}
                        <div className="mt-3 flex items-center justify-end pt-2">
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => handleCopy(message.content, message.id)}
                            className=" ">
                            {copiedId === message.id ? (
                              <>
                                <Check className="size-3 text-emerald-500" />
                              </>
                            ) : (
                              <>
                                <Copy className="size-3" />
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isSending && (
                <div className="flex items-center gap-2 text-muted-foreground text-xs">
                  <div className="size-2 animate-pulse rounded-full bg-primary" />
                  <span>Thinking and generating response...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* ── Tactile Chat Input Area ── */}
        <div className="p-4 pt-0">
          <div className="relative rounded-xl border dark:border-border border-border/60 bg-muted/30 p-3 shadow-xs backdrop-blur-xl dark:bg-muted/20">
            {/* Attachment preview chips */}
            {attachedFiles.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1.5">
                {attachedFiles.map((file, idx) => (
                  <span
                    key={file.name + idx}
                    className="flex items-center gap-1.5 rounded-md border border-border/60 bg-background px-2 py-1 text-[11px]">
                    <FileText className="size-3 text-muted-foreground" />
                    <span className="max-w-[150px] truncate">{file.name}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))}
                      className="size-4 p-0 hover:text-destructive">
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
            />

            {/* Input Textarea */}
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
              placeholder="Draft an outreach email, analyze a lead file, or ask anything..."
              className="w-full resize-none border-0 bg-transparent px-2 text-foreground  outline-none placeholder:text-muted-foreground/60 focus:ring-0"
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
                  className="size-8 border-border/60 bg-background hover:bg-background/80">
                  <Paperclip className="size-3.5 text-muted-foreground" />
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 gap-1.5 border-border/60 bg-background px-3 font-normal text-xs hover:bg-background/80">
                  <ArchiveIcon className="size-3.5 text-muted-foreground" />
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
                      className="h-8 gap-1.5 border-border/60 bg-background px-2.5 font-normal text-xs shadow-2xs hover:bg-muted/40">
                      <SelectedModelIcon size={14} />
                      <span className="font-medium text-foreground">{selectedModel.name}</span>
                      <ChevronDown className="size-3 text-muted-foreground" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent align="end" side="top" className="w-64 rounded-xl p-2 shadow-lg">
                    <div className="mb-1.5 px-2 font-medium text-[11px] text-muted-foreground uppercase tracking-wider">
                      Select Model
                    </div>
                    <div className="space-y-1">
                      {AI_MODELS.map((model) => {
                        const isSelected = selectedModel.id === model.id;
                        const ModelIcon = model.icon;
                        return (
                          <div
                            key={model.id}
                            onClick={() => setSelectedModel(model)}
                            className={cn(
                              "flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-xs transition-colors",
                              isSelected
                                ? "bg-muted font-medium text-foreground"
                                : "hover:bg-muted/50",
                            )}>
                            <div className="flex items-center gap-2.5">
                              <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted/60">
                                <ModelIcon size={14} />
                              </div>
                              <div>
                                <div className="text-foreground">{model.name}</div>
                                <div className="text-[10px] text-muted-foreground">
                                  {model.provider}
                                </div>
                              </div>
                            </div>
                            {isSelected ? (
                              <Check className="size-3.5 text-primary" />
                            ) : (
                              <Badge
                                variant="outline"
                                className="rounded-md border-border/60 py-0 text-[10px] text-muted-foreground">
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
                    className="size-8">
                    <Square className="size-3.5 fill-current" />
                  </Button>
                ) : !inputText.trim() && attachedFiles.length === 0 ? (
                  <Button
                    size="icon"
                    variant="outline"
                    className="size-8 border-border/60 bg-background hover:bg-background/80">
                    <Mic className="size-4 text-muted-foreground" />
                  </Button>
                ) : (
                  /* Tactile Primary Button with bottom reflection line */
                  <Button
                    size="icon"
                    onClick={handleSendMessage}
                    className="relative size-8 overflow-hidden bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 active:scale-95">
                    <span className="absolute bottom-0 -z-10 h-2 w-full rotate-8 bg-white/20 blur-xs" />
                    <SendHorizontal className="size-4" />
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
