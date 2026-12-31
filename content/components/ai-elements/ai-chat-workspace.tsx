/**
 * @title "AI Chat Workspace"
 * @description "Minimal AI assistant workspace with a high-contrast collapsible sidebar, model selector, reasoning inspector, attachments, and clean composer."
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
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Paperclip,
  Pencil,
  Pin,
  PinOff,
  Plus,
  Search,
  Square,
  ThumbsDown,
  Trash2,
  X,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

import AiBranchingSwitcher from "./ai-branching-switcher";
import { CitationBadge } from "./ai-citation-popover";
import AiConnectorMatrix from "./ai-connector-matrix";
import AiFeedbackModal from "./ai-feedback-modal";
import AiModelSelector, { AI_MODELS, type AiModel } from "./ai-model-selector";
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
  pinned?: boolean;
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
  { id: "c1", title: "Next.js 16 bundle audit", timestamp: "10m" },
  { id: "c2", title: "React rendering review", timestamp: "2h" },
  { id: "c3", title: "Tailwind v4 tokens", timestamp: "1d" },
  { id: "c4", title: "E2E test suite setup", timestamp: "2d" },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "m1",
    role: "user",
    content: "Audit our Next.js 16 App Router bundle size and recommend targeted improvements.",
    attachments: [{ name: "next.config.mjs", size: "2.4 KB" }],
  },
  {
    id: "m2",
    role: "assistant",
    thoughtSteps: [
      "Inspected App Router layout and route segments for client bundle leaks [1].",
      "Cross-referenced recommended optimizations for React 19 and Turbopack.",
      "Summarized actionable bundle reductions and verification commands [2].",
    ],
    thoughtDuration: "2.3s",
    thoughtTokens: 764,
    branches: [
      `### Bundle Audit Summary

I audited your **Next.js 16 App Router** configuration and identified three quick wins [1].

| Area | Impact | Recommendation |
| :--- | :--- | :--- |
| \`lucide-react\` | Medium | Keep named imports for clean tree-shaking [2] |
| Markdown parser | High | Render static documentation on the server [3] |
| Client wrappers | Medium | Push \`"use client"\` down to interactive leaves |

### Next Steps
1. **Run the bundle analyzer**:
\`\`\`bash
pnpm exec next experimental-analyze
\`\`\`

2. **Split heavy client panels**:
   - Lazy-load modals, drawers, and syntax highlighters [2].
   - Keep layout shells and static headers as Server Components [1].
   - Verify keyboard focus and contrast across interactive states [3].`,
      `### Core Web Vitals Focus

Targeted changes focused specifically on **LCP** and **CLS** for entry routes:

- **Static shell**: Convert top navigation wrappers into Server Components [2].
- **Payload reduction**: Trim client JS by moving syntax highlighting to build time.

\`\`\`bash
pnpm build
\`\`\``,
      `### Incremental Rollout

Pair performance audits with automated checks before merging:

1. Server Component boundary audit (Turbopack)
2. Accessible color and contrast verification [3]

Both run cleanly inside standard CI checks.`,
    ],
    activeBranchIndex: 0,
    content: `### Bundle Audit Summary

I audited your **Next.js 16 App Router** configuration and identified three quick wins [1].

| Area | Impact | Recommendation |
| :--- | :--- | :--- |
| \`lucide-react\` | Medium | Keep named imports for clean tree-shaking [2] |
| Markdown parser | High | Render static documentation on the server [3] |
| Client wrappers | Medium | Push \`"use client"\` down to interactive leaves |

### Next Steps
1. **Run the bundle analyzer**:
\`\`\`bash
pnpm exec next experimental-analyze
\`\`\`

2. **Split heavy client panels**:
   - Lazy-load modals, drawers, and syntax highlighters [2].
   - Keep layout shells and static headers as Server Components [1].
   - Verify keyboard focus and contrast across interactive states [3].`,
  },
];

const SUGGESTIONS = [
  "Audit bundle size",
  "Review component accessibility",
  "Refactor state updates",
  "Draft API route tests",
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
          <div className="my-3 overflow-x-auto">
            <table className="w-full text-left text-xs">{children}</table>
          </div>
        ),
        th: ({ children }) => (
          <th className="text-muted-foreground pr-4 pb-2 font-medium">{children}</th>
        ),
        td: ({ children }) => <td className="py-1.5 pr-4">{children}</td>,
      }}>
      {content}
    </ReactMarkdown>
  );
}

export default function AiChatWorkspace() {
  const [conversations, setConversations] = React.useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = React.useState("c1");
  const [messages, setMessages] = React.useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = React.useState("");

  const [selectedModel, setSelectedModel] = React.useState<AiModel>(AI_MODELS[0]);
  const [effort, setEffort] = React.useState("Medium");

  const [isToolsOpen, setIsToolsOpen] = React.useState(false);
  const [isListening, setIsListening] = React.useState(false);
  const [feedbackMessageId, setFeedbackMessageId] = React.useState<string | null>(null);

  const isMobile = useIsMobile();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(
    () => typeof window !== "undefined" && window.innerWidth >= 768,
  );
  const [isSending, setIsSending] = React.useState(false);
  const [attachedFiles, setAttachedFiles] = React.useState<{ name: string; size: string }[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [openMenuChatId, setOpenMenuChatId] = React.useState<string | null>(null);
  const [editingChatId, setEditingChatId] = React.useState<string | null>(null);
  const [editingTitle, setEditingTitle] = React.useState("");

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const renameInputRef = React.useRef<HTMLInputElement>(null);
  const skipMenuFocusRestoreRef = React.useRef(false);
  const streamTimerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const streamDelayRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    if (editingChatId) {
      renameInputRef.current?.focus();
      renameInputRef.current?.select();
    }
  }, [editingChatId]);

  React.useEffect(() => {
    setIsSidebarOpen(!isMobile);
  }, [isMobile]);

  React.useEffect(() => {
    if (!isMobile || !isSidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobile, isSidebarOpen]);

  React.useEffect(() => {
    return () => {
      if (streamDelayRef.current) clearTimeout(streamDelayRef.current);
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  const filteredConversations = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return conversations;
    return conversations.filter((c) => c.title.toLowerCase().includes(query));
  }, [conversations, searchQuery]);

  const pinnedConversations = React.useMemo(
    () => filteredConversations.filter((c) => c.pinned),
    [filteredConversations],
  );
  const recentConversations = React.useMemo(
    () => filteredConversations.filter((c) => !c.pinned),
    [filteredConversations],
  );

  const activeConversation = React.useMemo(
    () => conversations.find((c) => c.id === activeChatId),
    [conversations, activeChatId],
  );

  const stopStream = () => {
    if (streamDelayRef.current) {
      clearTimeout(streamDelayRef.current);
      streamDelayRef.current = null;
    }
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsSending(false);
  };

  const triggerStreamResponse = (promptQuery: string) => {
    stopStream();
    setIsSending(true);

    const streamId = `assistant-${Date.now()}`;
    const thoughtSteps = [
      `Parsed request using ${selectedModel.name} (${effort} effort).`,
      `Reviewed relevant context for "${promptQuery.slice(0, 32)}" [1].`,
      "Prepared structured answer with verification steps [2].",
    ];

    const responseOption1 = `### Summary

Handled request with **${selectedModel.name}** (${effort} effort) [1]:

- **Prompt**: \`${promptQuery.trim() || "Audit bundle size"}\`
- **Check**: Verified imports, boundaries, and accessibility [2].

\`\`\`bash
pnpm exec tsc --noEmit
\`\`\`

All checks align with **React 19** and **Next.js 16** conventions [3].`;

    const responseOption2 = `### Quick Audit

Focused pass on layout and client JS weight:

\`\`\`bash
pnpm build
\`\`\`

Keep heavy client modules isolated behind dynamic imports [2].`;

    const responseOption3 = `### Verification Checklist

- Check contrast ratios on light and dark surfaces [3]
- Confirm keyboard navigation and focus rings
- Verify zero TypeScript or lint errors`;

    setMessages((prev) => [
      ...prev,
      {
        id: streamId,
        role: "assistant",
        thoughtSteps,
        thoughtDuration: "2.1s",
        thoughtTokens: 612,
        branches: [responseOption1, responseOption2, responseOption3],
        activeBranchIndex: 0,
        content: "",
      },
    ]);

    streamDelayRef.current = setTimeout(() => {
      const tokens = responseOption1.split(" ");
      let tokenIndex = 0;

      streamTimerRef.current = setInterval(() => {
        tokenIndex += 2;
        const currentSlice = tokens.slice(0, tokenIndex).join(" ");
        setMessages((prev) =>
          prev.map((msg) => (msg.id === streamId ? { ...msg, content: currentSlice } : msg)),
        );

        if (tokenIndex >= tokens.length) {
          stopStream();
        }
      }, 30);
    }, 350);
  };

  const handleSendMessage = () => {
    if (isSending || (!inputText.trim() && attachedFiles.length === 0)) return;

    const currentInput = inputText.trim();
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: currentInput,
      attachments: attachedFiles.length > 0 ? [...attachedFiles] : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setAttachedFiles([]);
    setIsListening(false);
    triggerStreamResponse(currentInput);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isSending) handleSendMessage();
    }
  };

  const handleNewChat = () => {
    stopStream();
    const newId = `c-${Date.now()}`;
    setConversations((prev) => [{ id: newId, title: "New chat", timestamp: "Now" }, ...prev]);
    setActiveChatId(newId);
    setMessages([]);
    setIsListening(false);
    if (isMobile) setIsSidebarOpen(false);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (activeChatId === id) {
        if (remaining.length > 0) {
          setActiveChatId(remaining[0].id);
        } else {
          setActiveChatId("");
          setMessages([]);
        }
      }
      return remaining;
    });
  };

  const handleTogglePin = (id: string) => {
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c)));
  };

  const handleStartRename = (conv: Conversation) => {
    setEditingChatId(conv.id);
    setEditingTitle(conv.title);
  };

  const handleCommitRename = (id: string) => {
    const nextTitle = editingTitle.trim();
    if (nextTitle) {
      setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, title: nextTitle } : c)));
    }
    setEditingChatId(null);
    setEditingTitle("");
  };

  const handleCancelRename = () => {
    setEditingChatId(null);
    setEditingTitle("");
  };

  const handleDuplicateConversation = (conv: Conversation) => {
    const newId = `c-${Date.now()}`;
    const copy: Conversation = {
      id: newId,
      title: `${conv.title} (copy)`,
      timestamp: "Now",
      pinned: conv.pinned,
    };
    setConversations((prev) => {
      const idx = prev.findIndex((c) => c.id === conv.id);
      if (idx === -1) return [copy, ...prev];
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return next;
    });
    setActiveChatId(newId);
  };

  const renderConversationRow = (conv: Conversation) => {
    const isActive = activeChatId === conv.id;
    const isMenuOpen = openMenuChatId === conv.id;
    const isEditing = editingChatId === conv.id;

    return (
      <li
        key={conv.id}
        className={cn(
          "group relative flex items-center rounded-lg transition-colors duration-150",
          isActive
            ? "bg-card text-foreground dark:bg-accent dark:ring-foreground/10 dark:ring-1"
            : "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong/60 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-card",
        )}>
        {isEditing ? (
          <div className="w-full px-1.5 py-1">
            <Input
              ref={renameInputRef}
              value={editingTitle}
              onChange={(e) => setEditingTitle(e.target.value)}
              onBlur={() => handleCommitRename(conv.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleCommitRename(conv.id);
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  handleCancelRename();
                }
              }}
              aria-label="Rename conversation"
              className="bg-card text-foreground dark:bg-background h-7 rounded-md border-0 px-2 text-sm shadow-none focus-visible:ring-1"
            />
          </div>
        ) : (
          <>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setActiveChatId(conv.id);
                if (isMobile) setIsSidebarOpen(false);
              }}
              className={cn(
                "h-9 min-w-0 flex-1 justify-between gap-2 rounded-lg px-2.5 text-left text-sm font-normal hover:bg-transparent",
                isActive ? "text-foreground font-medium" : "hover:text-foreground text-current",
              )}>
              <span className="truncate">{conv.title}</span>
              <span
                className={cn(
                  "text-muted-foreground shrink-0 text-xs tabular-nums transition-opacity group-focus-within:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-0",
                  isMenuOpen && "opacity-0",
                )}>
                {conv.timestamp}
              </span>
            </Button>

            <DropdownMenu
              open={isMenuOpen}
              onOpenChange={(open) => setOpenMenuChatId(open ? conv.id : null)}>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`More actions for ${conv.title}`}
                  className={cn(
                    "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/20 absolute right-1.5 size-6 rounded-md transition-opacity group-focus-within:opacity-100 focus-visible:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100",
                    isMenuOpen ? "opacity-100" : "opacity-0",
                  )}>
                  <MoreHorizontal aria-hidden="true" className="size-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                side="bottom"
                onCloseAutoFocus={(e) => {
                  if (skipMenuFocusRestoreRef.current) {
                    e.preventDefault();
                    skipMenuFocusRestoreRef.current = false;
                    renameInputRef.current?.focus();
                    renameInputRef.current?.select();
                  }
                }}
                className="dark:border-foreground/15 w-44 rounded-xl p-1 shadow-none">
                <DropdownMenuItem
                  onClick={() => handleTogglePin(conv.id)}
                  className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-xs">
                  {conv.pinned ? (
                    <>
                      <PinOff aria-hidden="true" className="size-3.5" />
                      <span>Unpin</span>
                    </>
                  ) : (
                    <>
                      <Pin aria-hidden="true" className="size-3.5" />
                      <span>Pin</span>
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    skipMenuFocusRestoreRef.current = true;
                    handleStartRename(conv);
                  }}
                  className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-xs">
                  <Pencil aria-hidden="true" className="size-3.5" />
                  <span>Rename</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleDuplicateConversation(conv)}
                  className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-xs">
                  <Copy aria-hidden="true" className="size-3.5" />
                  <span>Duplicate</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => handleDeleteConversation(conv.id)}
                  className="text-destructive focus:text-destructive cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-xs">
                  <Trash2 aria-hidden="true" className="size-3.5" />
                  <span>Delete</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </li>
    );
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files).map((f) => ({
      name: f.name,
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }));
    setAttachedFiles((prev) => [...prev, ...files]);
    e.target.value = "";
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
    <div className="bg-card text-card-foreground relative mx-auto flex h-[680px] w-full overflow-hidden rounded-3xl shadow-none sm:h-[760px]">
      {/* Mobile Drawer Backdrop */}
      {isMobile && isSidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsSidebarOpen(false)}
          className="bg-foreground/25 dark:bg-background/70 absolute inset-0 z-20 transition-opacity duration-200"
        />
      )}

      {/* Sidebar */}
      <aside
        aria-label="Conversation history"
        aria-hidden={!isSidebarOpen}
        inert={!isSidebarOpen}
        className={cn(
          "bg-secondary dark:bg-sidebar flex flex-col overflow-hidden",
          isMobile
            ? "absolute inset-y-0 left-0 z-30 w-68 max-w-[82%] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
            : "shrink-0 transition-[width,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
          isMobile && (isSidebarOpen ? "translate-x-0" : "-translate-x-full"),
          !isMobile && (isSidebarOpen ? "w-64 opacity-100" : "w-0 opacity-0"),
        )}>
        <div className="flex h-full w-64 shrink-0 flex-col p-3">
          {/* Sidebar Header */}
          <div className="flex h-9 items-center justify-between px-1.5">
            <div className="flex items-center gap-2">
              <Logo aria-hidden="true" className="text-foreground size-4 shrink-0" />
              <span className="text-foreground text-sm font-medium tracking-tight">Assistant</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setIsSidebarOpen(false)}
              className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-card rounded-lg"
              aria-label="Close sidebar">
              <PanelLeftClose aria-hidden="true" className="size-4" />
            </Button>
          </div>

          {/* Primary Sidebar Action */}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleNewChat}
            className="bg-card text-foreground dark:bg-accent-strong dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 mt-3 h-9 w-full justify-start gap-2 rounded-lg px-3 text-sm font-medium shadow-none transition-colors dark:ring-1">
            <Plus aria-hidden="true" className="size-4 shrink-0" />
            <span>New chat</span>
          </Button>

          {/* Search */}
          <div className="relative mt-2">
            <Search
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search conversations"
              autoComplete="off"
              spellCheck={false}
              className="bg-card text-foreground placeholder:text-muted-foreground dark:bg-card dark:ring-foreground/12 h-9 rounded-lg border-0 pl-8 text-sm shadow-none focus-visible:ring-1 dark:ring-1"
            />
          </div>

          {/* Conversation List */}
          <div className="mt-5 flex-1 space-y-4 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div>
                <p className="text-muted-foreground mb-1.5 px-2 text-xs font-medium">Recent</p>
                <p className="text-muted-foreground px-2 py-4 text-xs">No matching chats</p>
              </div>
            ) : (
              <>
                {pinnedConversations.length > 0 && (
                  <div>
                    <p className="text-muted-foreground mb-1.5 px-2 text-xs font-medium">Pinned</p>
                    <ul className="space-y-0.5">
                      {pinnedConversations.map(renderConversationRow)}
                    </ul>
                  </div>
                )}
                {recentConversations.length > 0 && (
                  <div>
                    <p className="text-muted-foreground mb-1.5 px-2 text-xs font-medium">Recent</p>
                    <ul className="space-y-0.5">
                      {recentConversations.map(renderConversationRow)}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="bg-card flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex h-12 shrink-0 items-center justify-between gap-3 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            {(isMobile || !isSidebarOpen) && (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open sidebar"
                className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-background rounded-lg">
                <PanelLeftOpen aria-hidden="true" className="size-4" />
              </Button>
            )}
            <p className="text-foreground truncate text-sm font-medium">
              {activeConversation?.title ?? "New chat"}
            </p>
          </div>
          <span className="text-muted-foreground hidden shrink-0 text-xs sm:inline">
            {selectedModel.name}
          </span>
        </div>

        {/* Message Stream */}
        <MessageScrollerProvider
          autoScroll
          defaultScrollPosition="last-anchor"
          scrollPreviousItemPeek={48}
          className="min-h-0 flex-1">
          <MessageScroller className="h-full">
            <MessageScrollerViewport className="px-4 py-4 sm:px-6">
              <MessageScrollerContent ariaBusy={isSending} className="mx-auto min-h-full max-w-3xl">
                {messages.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="bg-secondary dark:bg-background flex size-10 items-center justify-center rounded-xl">
                      <Logo aria-hidden="true" className="text-foreground size-5" />
                    </div>
                    <h2 className="text-foreground mt-4 text-xl font-medium tracking-tight sm:text-2xl">
                      What are we working on?
                    </h2>
                    <p className="text-muted-foreground mt-1.5 max-w-sm text-sm">
                      Ask a question, attach a file, or pick a prompt below.
                    </p>

                    <div className="mt-6 flex max-w-md flex-wrap justify-center gap-2">
                      {SUGGESTIONS.map((text) => (
                        <Button
                          key={text}
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setInputText(text)}
                          className="bg-secondary text-foreground dark:bg-background [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent h-8 rounded-lg px-3 text-xs font-normal shadow-none">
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
                        {message.role === "user" && (
                          <div className="bg-secondary text-foreground dark:bg-accent max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[75%]">
                            {message.attachments && message.attachments.length > 0 && (
                              <div className="mb-2 flex flex-wrap gap-1.5">
                                {message.attachments.map((att) => (
                                  <span
                                    key={att.name}
                                    className="bg-card text-foreground dark:bg-background flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs">
                                    <FileText
                                      aria-hidden="true"
                                      className="text-muted-foreground size-3.5"
                                    />
                                    <span>{att.name}</span>
                                    <span className="text-muted-foreground tabular-nums">
                                      {att.size}
                                    </span>
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="whitespace-pre-wrap">{message.content}</p>
                          </div>
                        )}

                        {message.role === "assistant" && (
                          <div className="group text-foreground relative w-full space-y-3 text-sm leading-relaxed">
                            {message.thoughtSteps && message.thoughtSteps.length > 0 && (
                              <AiReasoningInspector
                                steps={message.thoughtSteps}
                                duration={message.thoughtDuration || "2.1s"}
                                tokens={message.thoughtTokens || 640}
                                renderPreview={false}
                                defaultOpen={false}
                              />
                            )}

                            <div className="text-foreground w-full">
                              <div className="[&>code]:bg-secondary [&>pre]:bg-secondary dark:[&>code]:bg-background dark:[&>pre]:bg-background w-full max-w-none space-y-2 text-sm leading-relaxed [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&>code]:rounded-sm [&>code]:px-1.5 [&>code]:py-0.5 [&>code]:font-mono [&>code]:text-xs [&>h1]:text-base [&>h1]:font-medium [&>h2]:text-sm [&>h2]:font-medium [&>h3]:text-sm [&>h3]:font-medium [&>ol]:list-decimal [&>ol]:space-y-1 [&>ol]:pl-5 [&>p]:mb-2 [&>p:last-child]:mb-0 [&>pre]:overflow-x-auto [&>pre]:rounded-xl [&>pre]:p-3.5 [&>strong]:font-medium [&>ul]:list-disc [&>ul]:space-y-1 [&>ul]:pl-5">
                                <MarkdownContent content={message.content} />
                              </div>

                              {message.branches && message.branches.length > 1 ? (
                                <div className="mt-3 flex items-center gap-1">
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
                                    className="flex-1"
                                  />
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-xs"
                                    onClick={() => setFeedbackMessageId(message.id)}
                                    aria-label="Provide feedback"
                                    title="Provide feedback"
                                    className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-background size-7 shrink-0 rounded-md">
                                    <ThumbsDown aria-hidden="true" className="size-3.5" />
                                  </Button>
                                </div>
                              ) : (
                                <div className="mt-2 flex items-center justify-end gap-1">
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-xs"
                                    onClick={() => setFeedbackMessageId(message.id)}
                                    aria-label="Provide feedback"
                                    title="Provide feedback"
                                    className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-background size-7 rounded-md">
                                    <ThumbsDown aria-hidden="true" className="size-3.5" />
                                  </Button>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon-xs"
                                    onClick={() => handleCopy(message.content, message.id)}
                                    aria-label={
                                      copiedId === message.id ? "Copied" : "Copy response"
                                    }
                                    title={copiedId === message.id ? "Copied" : "Copy response"}
                                    className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-secondary [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-background size-7 rounded-md">
                                    {copiedId === message.id ? (
                                      <Check
                                        aria-hidden="true"
                                        className="text-foreground size-3.5"
                                      />
                                    ) : (
                                      <Copy aria-hidden="true" className="size-3.5" />
                                    )}
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </MessageScrollerItem>
                    ))}

                    {isSending && (
                      <MessageScrollerItem messageId="sending-indicator" className="py-1">
                        <p className="text-muted-foreground text-xs">Thinking...</p>
                      </MessageScrollerItem>
                    )}
                  </div>
                )}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>

        {/* Composer */}
        <div className="px-4 pt-2 pb-4 sm:px-6 sm:pb-5">
          <div className="bg-secondary dark:bg-sidebar dark:ring-foreground/12 mx-auto max-w-3xl rounded-2xl p-3 shadow-none dark:ring-1">
            {attachedFiles.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1.5">
                {attachedFiles.map((file, idx) => (
                  <span
                    key={`${file.name}-${idx}`}
                    className="bg-card text-foreground flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs">
                    <FileText aria-hidden="true" className="text-muted-foreground size-3.5" />
                    <span className="max-w-[160px] truncate">{file.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label={`Remove ${file.name}`}
                      className="text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-destructive size-4 rounded-sm p-0">
                      <X aria-hidden="true" className="size-3" />
                    </Button>
                  </span>
                ))}
              </div>
            )}

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileAttach}
              multiple
              className="hidden"
              aria-label="Upload file attachments"
              tabIndex={-1}
            />

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
              name="prompt"
              aria-label="Message"
              autoComplete="off"
              placeholder={isListening ? "Listening..." : "Ask anything..."}
              className="text-foreground placeholder:text-muted-foreground w-full resize-none border-0 bg-transparent px-1.5 text-sm leading-relaxed outline-none focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:outline-none"
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach files"
                  aria-label="Attach files"
                  className="bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 h-8 w-8 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] dark:ring-1">
                  <Paperclip aria-hidden="true" className="size-4" />
                </Button>

                <AiConnectorMatrix
                  open={isToolsOpen}
                  onOpenChange={setIsToolsOpen}
                  trigger={
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={isToolsOpen}
                      className={cn(
                        "h-8 gap-1.5 rounded-lg px-2.5 text-xs font-medium shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
                        isToolsOpen
                          ? "bg-accent-strong text-foreground dark:bg-foreground/25 dark:text-foreground dark:ring-foreground/25 dark:ring-1"
                          : "bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 dark:ring-1",
                      )}>
                      <ArchiveIcon aria-hidden="true" className="size-3.5" />
                      <span>Tools</span>
                    </Button>
                  }
                />
              </div>

              <div className="flex items-center gap-1.5">
                <AiModelSelector
                  selectedModel={selectedModel}
                  onSelectModel={setSelectedModel}
                  effort={effort}
                  onSelectEffort={setEffort}
                />

                {isSending ? (
                  <Button
                    type="button"
                    size="icon-sm"
                    onClick={stopStream}
                    aria-label="Stop generating"
                    title="Stop generating"
                    className="bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/90 h-8 w-8 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <Square aria-hidden="true" className="size-3 fill-current" />
                  </Button>
                ) : !inputText.trim() && attachedFiles.length === 0 ? (
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => setIsListening((prev) => !prev)}
                    aria-pressed={isListening}
                    aria-label={isListening ? "Stop voice input" : "Voice input"}
                    title={isListening ? "Stop voice input" : "Voice input"}
                    className={cn(
                      "h-8 w-8 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]",
                      isListening
                        ? "bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/90"
                        : "bg-card text-foreground dark:bg-accent-strong dark:text-foreground dark:ring-foreground/12 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent-strong [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/25 dark:ring-1",
                    )}>
                    <Mic aria-hidden="true" className="size-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="icon-sm"
                    onClick={handleSendMessage}
                    aria-label="Send message"
                    title="Send message"
                    className="bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/90 h-8 w-8 rounded-lg shadow-none transition-[color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <ArrowUp aria-hidden="true" className="size-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feedback Modal */}
      <Dialog
        open={Boolean(feedbackMessageId)}
        onOpenChange={(isOpen) => {
          if (!isOpen) setFeedbackMessageId(null);
        }}>
        <DialogContent className="p-4 sm:max-w-md">
          <DialogTitle className="sr-only">Provide feedback</DialogTitle>
          <DialogDescription className="sr-only">
            Select categories and add optional feedback on this response.
          </DialogDescription>
          <AiFeedbackModal
            onCancel={() => setFeedbackMessageId(null)}
            onSubmitFeedback={() => {
              setTimeout(() => setFeedbackMessageId(null), 800);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
