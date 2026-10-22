/**
 * @title "AI Citation Popover"
 * @description "Interactive citation badge preview with smooth hover transitions, persistent click support, and grounded source verification."
 */
"use client";

import * as React from "react";
import { ExternalLink, CheckCircle2, BookOpen, BookCheck } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

interface SourceItem {
  id: number;
  title: string;
  domain: string;
  snippet: string;
  score: string;
  url: string;
}

const SOURCES: Record<number, SourceItem> = {
  1: {
    id: 1,
    title: "Attention Is All You Need — Transformer Architecture",
    domain: "arxiv.org",
    snippet:
      "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder connected through an attention mechanism.",
    score: "98% match",
    url: "https://arxiv.org/abs/1706.03762",
  },
  2: {
    id: 2,
    title: "Next.js App Router Architecture & Streaming Guide",
    domain: "nextjs.org",
    snippet:
      "Server Components allow developers to render components on the server and stream UI directly to the client chunk by chunk.",
    score: "96% match",
    url: "https://nextjs.org/docs/app",
  },
  3: {
    id: 3,
    title: "WCAG 2.2 Accessible Name and Description Computation",
    domain: "w3.org",
    snippet:
      "Accessible names provide an interactive element with a programmatic label that assistive technologies expose to end users.",
    score: "94% match",
    url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
  },
};

const REAL_AI_MARKDOWN = `Modern generative architectures rely primarily on **multi-head self-attention mechanisms** [1] to build contextual representations across long token sequences. 

When integrated with **React Server Components** [2], full answers stream chunk-by-chunk to the client without incurring hefty JavaScript bundle costs. Additionally, adhering to strict accessibility guidelines [3] ensures that interactive preview popovers remain accessible for keyboard and screen reader navigation.

### Key Architectural Takeaways
- **Latency Optimization**: Speculative decoding and KV-caching minimize time-to-first-token.
- **Verification**: Grounding models cross-reference claims against indexed retrieval chunks [1].`;

export default function AiCitationPopover() {
  const [markdownText] = React.useState(REAL_AI_MARKDOWN);

  const renderCitationBadge = (id: number) => {
    const item = SOURCES[id];
    if (!item) return `[${id}]`;

    return (
      <HoverCard key={id} openDelay={120} closeDelay={150}>
        <HoverCardTrigger asChild>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md bg-muted px-1.5 py-0.5 text-xs font-mono font-medium text-foreground transition-all duration-150 hover:bg-muted/80 hover:scale-105 active:scale-95 mx-0.5 align-baseline cursor-pointer"
          >
            [{id}]
          </button>
        </HoverCardTrigger>
        <HoverCardContent
          align="start"
          side="bottom"
          sideOffset={8}
          className="w-80 rounded-2xl bg-card p-4 shadow-none backdrop-blur-md"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <BookOpen className="size-3.5" />
                <span>{item.domain}</span>
              </div>
              <Badge variant="secondary" className="gap-1 text-[10px] text-foreground">
                <CheckCircle2 className="size-3 text-foreground" />
                {item.score}
              </Badge>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground leading-snug">{item.title}</h4>
              <p className="mt-1.5 text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                &ldquo;{item.snippet}&rdquo;
              </p>
            </div>
            <div className="pt-1">
              <Button variant="outline" size="sm" className="w-full h-8 text-xs gap-1.5" asChild>
                <a href={item.url} target="_blank" rel="noreferrer">
                  <span>Open verified source</span>
                  <ExternalLink className="size-3" />
                </a>
              </Button>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    );
  };

  const parseWithCitations = (children: React.ReactNode): React.ReactNode => {
    if (typeof children === "string") {
      const parts = children.split(/(\[\d+\])/g);
      if (parts.length === 1) return children;

      return parts.map((part, index) => {
        const match = part.match(/^\[(\d+)\]$/);
        if (match) {
          const id = parseInt(match[1], 10);
          return <React.Fragment key={index}>{renderCitationBadge(id)}</React.Fragment>;
        }
        return part;
      });
    }

    if (Array.isArray(children)) {
      return children.map((child, idx) => (
        <React.Fragment key={idx}>{parseWithCitations(child)}</React.Fragment>
      ));
    }

    return children;
  };

  return (
    <div className="w-full max-w-xl p-2 sm:p-4">
      <div className="space-y-4">
        {/* Header meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookCheck className="size-4 text-foreground" />
            <span className="text-xs font-medium text-foreground">AI Grounded Synthesis</span>
          </div>
          <span className="text-xs text-muted-foreground">Hover citations to preview</span>
        </div>

        {/* Real Markdown Answer Viewport */}
        <div className="typeset typeset-chat text-sm leading-relaxed text-foreground [&>p]:mb-3 [&>ul]:mb-3 [&>h3]:text-sm [&>h3]:font-medium [&>h3]:mt-4 [&>h3]:mb-2">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ children }) => <p>{parseWithCitations(children)}</p>,
              li: ({ children }) => <li>{parseWithCitations(children)}</li>,
              strong: ({ children }) => <strong>{parseWithCitations(children)}</strong>,
            }}
          >
            {markdownText}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
