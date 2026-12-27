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
  Copy,
  FileText,
  Mic,
  PanelLeftClose,
  PanelLeftOpen,
  Paperclip,
  Plus,
  Search,
  Square,
  ThumbsDown,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import AiBranchingSwitcher from "./ai-branching-switcher";
import { CitationBadge } from "./ai-citation-popover";
import AiConnectorMatrix from "./ai-connector-matrix";
import AiFeedbackModal from "./ai-feedback-modal";
import AiModelSelector, { type AiModel, AI_MODELS } from "./ai-model-selector";
import AiReasoningInspector from "./ai-reasoning-inspector";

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
  thoughtSteps?: string[];
  thoughtDuration?: string;
  thoughtTokens?: number;
  attachments?: { name: string; size: string }[];
  branches?: string[];
  activeBranchIndex?: number;
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  { id: "c1", title: "/goal Nightly E2E Test Suite", timestamp: "10m ago" },
  { id: "c2", title: "/find-skills react performance", timestamp: "2h ago" },
  { id: "c3", title: "/goal Migrate to Next.js 16", timestamp: "Yesterday" },
  { id: "c4", title: "/find-skills tailwind v4 tokens", timestamp: "2d ago" },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "m1",
    role: "user",
    content:
      "/goal Find top-rated performance skills and audit Next.js 16 App Router bundle sizes overnight.",
    attachments: [{ name: "next.config.mjs", size: "2.4 KB" }],
  },
  {
    id: "m2",
    role: "assistant",
    thoughtSteps: [
      "Triggered /goal autonomous execution pipeline for Next.js App Router performance.",
      "Invoked /find-skills protocol to query the skills.sh leaderboard for React & Next.js [1].",
      "Surfaced top-ranked skill: vercel-labs/agent-skills@react-best-practices (185K+ installs).",
      "Automated skill installation via npx skills add and scheduled verification suite [2].",
    ],
    thoughtDuration: "2.3s",
    thoughtTokens: 764,
    branches: [
      `### Autonomous Goal Execution Report (/goal)

I initiated an overnight autonomous session to locate the highest quality skills and audit your **Next.js 16 App Router** bundle [1].

### Discovered Skills (/find-skills)
| Skill Package | Installs | Source | Compatibility |
| :--- | :--- | :--- | :--- |
| \`vercel-labs/agent-skills@react-best-practices\` | 185K+ | Official (vercel-labs) | React 19, Turbopack [2] |
| \`anthropics/skills@frontend-design\` | 120K+ | Official (anthropics) | Tailwind CSS v4, WCAG [3] |
| \`core-web-vitals/audit-suite\` | 42K+ | Verified | App Router Streaming |

---

### Executed Actions
1. **Installed Recommended Skill**:
\`\`\`bash
npx skills add vercel-labs/agent-skills@react-best-practices -g -y
\`\`\`

2. **Bundle & Server Component Verification**:
   - Validated streaming SSR boundaries with zero client bundle leaks [2].
   - Configured speculative decoding and KV cache grounding to minimize time-to-first-token [1].
   - Verified keyboard focus and screen reader semantics across all interactive controls [3].

3. **Scheduled Nightly /goal Runner**:
   - The runner is active in the background and will execute automated regression tests nightly without blocking your workflow.`,
      `### Alternative /goal Strategy (Direct Core Web Vitals)

Focused specifically on **LCP** and **CLS** minimization for high-traffic entry pages:

- **Installed Package**: \`core-web-vitals/audit-suite\`
- **Optimization**: Converted static shell elements into zero-JS Server Components [2].
- **Result**: Reduced initial JavaScript payload by 42 KB across all category routes.

To run an instant verification:
\`\`\`bash
npx skills run react-best-practices --target=app/
\`\`\``,
      `### Alternative /goal Strategy (Multi-Skill Pipeline)

A layered pipeline combining design system conformance with automated performance reviews:

1. \`vercel-labs/agent-skills@react-best-practices\` (Performance & Turbopack)
2. \`anthropics/skills@frontend-design\` (Semantic OKLCH & Accessible Tokens [3])

Both skills are configured to run automatically before each git commit.`,
    ],
    activeBranchIndex: 0,
    content: `### Autonomous Goal Execution Report (/goal)

I initiated an overnight autonomous session to locate the highest quality skills and audit your **Next.js 16 App Router** bundle [1].

### Discovered Skills (/find-skills)
| Skill Package | Installs | Source | Compatibility |
| :--- | :--- | :--- | :--- |
| \`vercel-labs/agent-skills@react-best-practices\` | 185K+ | Official (vercel-labs) | React 19, Turbopack [2] |
| \`anthropics/skills@frontend-design\` | 120K+ | Official (anthropics) | Tailwind CSS v4, WCAG [3] |
| \`core-web-vitals/audit-suite\` | 42K+ | Verified | App Router Streaming |

---

### Executed Actions
1. **Installed Recommended Skill**:
\`\`\`bash
npx skills add vercel-labs/agent-skills@react-best-practices -g -y
\`\`\`

2. **Bundle & Server Component Verification**:
   - Validated streaming SSR boundaries with zero client bundle leaks [2].
   - Configured speculative decoding and KV cache grounding to minimize time-to-first-token [1].
   - Verified keyboard focus and screen reader semantics across all interactive controls [3].

3. **Scheduled Nightly /goal Runner**:
   - The runner is active in the background and will execute automated regression tests nightly without blocking your workflow.`,
  },
];

const SUGGESTIONS = [
  "/goal Set up automated regression suite",
  "/find-skills react performance",
  "/find-skills pr review",
  "/goal Audit WCAG accessibility",
];

function parseCitations(children: React.ReactNode): React.ReactNode {
  if (typeof children === "string") {
    const parts = children.split(/(\[\d+\])/g);
    if (parts.length === 1) return children;

    return parts.map((part, index) => {
      const match = part.match(/^\[(\d+)\]$/);
      if (match) {
        const id = parseInt(match[1], 10);
        return <CitationBadge key={index} id={id} />;
      }
      return part;
    });
  }

  if (Array.isArray(children)) {
    return children.map((child, idx) => (
      <React.Fragment key={idx}>{parseCitations(child)}</React.Fragment>
    ));
  }

  return children;
}

function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => (
          <p className="mb-2 leading-relaxed last:mb-0">{parseCitations(children)}</p>
        ),
        li: ({ children }) => <li>{parseCitations(children)}</li>,
        strong: ({ children }) => <strong>{parseCitations(children)}</strong>,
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

export default function ChatAssistant01() {
  const [conversations, setConversations] = React.useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = React.useState("c1");
  const [messages, setMessages] = React.useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = React.useState("");

  const [selectedModel, setSelectedModel] = React.useState<AiModel>(AI_MODELS[0]);
  const [effort, setEffort] = React.useState("Medium");

  const [isToolsOpen, setIsToolsOpen] = React.useState(false);

  const [feedbackMessageId, setFeedbackMessageId] = React.useState<string | null>(null);

  const isMobile = useIsMobile();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isSending, setIsSending] = React.useState(false);
  const [attachedFiles, setAttachedFiles] = React.useState<{ name: string; size: string }[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setIsSidebarOpen(!isMobile);
  }, [isMobile]);

  const filteredConversations = React.useMemo(
    () => conversations.filter((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase())),
    [conversations, searchQuery],
  );

  const triggerStreamResponse = (promptQuery: string) => {
    setIsSending(true);

    const streamId = `assistant-${Date.now()}`;

    const thoughtSteps = [
      `Parsed query intent using ${selectedModel.name} (${selectedModel.provider}) with ${effort} reasoning effort.`,
      `Queried skills.sh leaderboard and retrieved verified skill signatures [1] for "${promptQuery.slice(0, 28)}".`,
      `Configured autonomous /goal pipeline with type-safe parameters [2].`,
    ];

    const responseOption1 = `### Autonomous Workflow Execution (/goal)

Processing request under **${selectedModel.name}** (${effort} reasoning effort) [1]:

- **Target Query**: \`${promptQuery.trim() || "/find-skills react performance"}\`
- **Grounded Verification**: Scanned official repositories and verified package reputations [2].

\`\`\`bash
# Install verified skill
npx skills add vercel-labs/agent-skills@react-best-practices -g -y
\`\`\`

All dependencies are verified compatible with **React 19** and **Next.js 16 App Router** [3]. The background runner will continue autonomous execution until the goal is fully achieved.`;

    const responseOption2 = `### Alternative Execution Path (Targeted Audit)

Applies fine-grained linting and bundle inspections without modifying system packages:

\`\`\`bash
npx skills find ${promptQuery.slice(0, 16) || "performance"} --owner vercel-labs
\`\`\`

Cross-referenced against verified App Router architectural guidelines [2].`;

    const responseOption3 = `### Alternative Execution Path (Multi-Agent Teamwork)

Dispatches subagents in parallel to concurrently verify performance, accessibility [3], and type safety.`;

    const assistantPlaceholder: Message = {
      id: streamId,
      role: "assistant",
      thoughtSteps,
      thoughtDuration: "2.1s",
      thoughtTokens: 612,
      branches: [responseOption1, responseOption2, responseOption3],
      activeBranchIndex: 0,
      content: "",
    };

    setMessages((prev) => [...prev, assistantPlaceholder]);

    setTimeout(() => {
      const tokens = responseOption1.split(" ");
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
      }, 30);
    }, 450);
  };

  const handleSendMessage = () => {
    if (isSending || (!inputText.trim() && attachedFiles.length === 0)) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: inputText.trim(),
      attachments: attachedFiles.length > 0 ? [...attachedFiles] : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputText.trim();
    setInputText("");
    setAttachedFiles([]);

    triggerStreamResponse(currentInput);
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

  const handleBranchChange = (messageId: string, newBranchIndex: number) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId && msg.branches) {
          return {
            ...msg,
            activeBranchIndex: newBranchIndex,
            content: msg.branches[newBranchIndex] || msg.content,
          };
        }
        return msg;
      }),
    );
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
                      Search agent skills with /find-skills, schedule overnight tasks with /goal, or
                      draft prompts. Whenever inspiration strikes, I am right here.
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
                  <div className="space-y-6">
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
                          <div className="group text-foreground relative w-full space-y-3 text-sm leading-relaxed">
                            {/* Reasoning Inspector */}
                            {message.thoughtSteps && message.thoughtSteps.length > 0 && (
                              <AiReasoningInspector
                                steps={message.thoughtSteps}
                                duration={message.thoughtDuration || "2.1s"}
                                tokens={message.thoughtTokens || 640}
                                renderPreview={false}
                                defaultOpen={false}
                              />
                            )}

                            {/* Main Message Content */}
                            <div className="text-foreground w-full rounded-xl bg-transparent px-1 py-1">
                              <div className="[&>code]:bg-muted [&>pre]:bg-muted w-full max-w-none space-y-2 text-sm leading-relaxed [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&>code]:rounded-sm [&>code]:px-1 [&>code]:py-0.5 [&>code]:font-mono [&>code]:text-xs [&>h1]:text-base [&>h1]:font-medium [&>h2]:text-sm [&>h2]:font-medium [&>h3]:text-sm [&>h3]:font-medium [&>ol]:list-decimal [&>ol]:space-y-1 [&>ol]:pl-5 [&>p]:mb-2 [&>p:last-child]:mb-0 [&>pre]:overflow-x-auto [&>pre]:rounded-lg [&>pre]:p-3 [&>strong]:font-medium [&>ul]:list-disc [&>ul]:space-y-1 [&>ul]:pl-5">
                                <MarkdownContent content={message.content} />
                              </div>

                              {/* Branching Switcher Bar */}
                              {message.branches && message.branches.length > 1 && (
                                <div className="mt-3">
                                  <AiBranchingSwitcher
                                    responses={message.branches}
                                    currentIndex={message.activeBranchIndex ?? 0}
                                    onIndexChange={(newIdx) =>
                                      handleBranchChange(message.id, newIdx)
                                    }
                                    onRegenerate={() =>
                                      triggerStreamResponse("Regenerate response variant")
                                    }
                                    renderContent={false}
                                  />
                                </div>
                              )}

                              {/* Message Action Footer */}
                              <div className="mt-2 flex items-center justify-end gap-1 pt-1">
                                <Button
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => setFeedbackMessageId(message.id)}
                                  aria-label="Report response quality feedback"
                                  title="Provide feedback"
                                  className="transition-transform active:scale-90">
                                  <ThumbsDown className="size-3" />
                                </Button>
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
                        <p className="text-muted-foreground animate-pulse text-xs">
                          Executing autonomous goal&hellip;
                        </p>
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
          <div className="border-border/60 bg-muted focus-within:border-border/90 focus-within:ring-ring/20 dark:border-border dark:bg-muted/20 relative rounded-xl border p-3 shadow-xs backdrop-blur-xl transition-[border-color,box-shadow] focus-within:ring-1">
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
              placeholder="Draft a goal, search skills, or type a prompt (e.g. /goal, /find-skills)…"
              className="text-foreground placeholder:text-muted-foreground/50 w-full resize-none border-0 bg-transparent px-2 outline-none focus:ring-0"
            />

            {/* Actions Bar */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2">
              {/* Left Actions */}
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach files or briefs"
                  aria-label="Attach files"
                  className="bg-card hover:bg-card/80 size-8 shadow-2xs transition-transform active:scale-95">
                  <Paperclip className="text-muted-foreground size-3.5" />
                </Button>

                {/* Integrations & Tools Dialog */}
                <AiConnectorMatrix
                  open={isToolsOpen}
                  onOpenChange={setIsToolsOpen}
                  trigger={
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-card hover:bg-card/80 h-8 gap-1.5 px-2.5 text-xs shadow-2xs transition-transform active:scale-95">
                      <ArchiveIcon className="text-muted-foreground size-3.5" />
                      <span className="text-foreground font-medium">Tools</span>
                    </Button>
                  }
                />
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2">
                {/* AI Model Selector */}
                <AiModelSelector
                  selectedModel={selectedModel}
                  onSelectModel={setSelectedModel}
                  effort={effort}
                  onSelectEffort={setEffort}
                />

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
                    className="bg-card hover:bg-card/80 size-8 shadow-2xs transition-transform active:scale-95">
                    <Mic className="text-muted-foreground size-4" />
                  </Button>
                ) : (
                  /* Tactile Primary Button */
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

      {/* RLHF Feedback Modal Dialog */}
      <Dialog
        open={Boolean(feedbackMessageId)}
        onOpenChange={(isOpen) => {
          if (!isOpen) setFeedbackMessageId(null);
        }}>
        <DialogContent className="p-4 sm:max-w-md">
          <DialogTitle className="sr-only">Provide Output Feedback</DialogTitle>
          <DialogDescription className="sr-only">
            Select categories and provide optional feedback on model output.
          </DialogDescription>
          <AiFeedbackModal
            onCancel={() => setFeedbackMessageId(null)}
            onSubmitFeedback={() => {
              setTimeout(() => setFeedbackMessageId(null), 1000);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
