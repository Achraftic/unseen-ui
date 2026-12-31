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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export interface SourceItem {
  id: number;
  title: string;
  domain: string;
  snippet: string;
  score: string;
  url: string;
}

export const SOURCES: Record<number, SourceItem> = {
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

export function CitationBadge({
  id,
  sources = SOURCES,
}: {
  id: number;
  sources?: Record<number, SourceItem>;
}) {
  const item = sources[id];
  if (!item) return <span>[{id}]</span>;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="xs"
          aria-label={`Citation ${id}: ${item.title}`}
          className="bg-muted text-foreground hover:bg-muted/80 mx-0.5 inline-flex h-auto min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-md px-1.5 py-0.5 align-baseline font-mono text-xs font-medium transition-all duration-150 hover:scale-105 active:scale-95">
          [{id}]
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        side="bottom"
        sideOffset={8}
        collisionPadding={12}
        className="bg-card w-80 max-w-[calc(100vw-2rem)] rounded-2xl p-4 shadow-none backdrop-blur-md">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="text-muted-foreground flex min-w-0 items-center gap-1.5 text-xs">
              <BookOpen className="size-3.5 shrink-0" />
              <span className="truncate">{item.domain}</span>
            </div>
            <Badge variant="secondary" className="text-foreground shrink-0 gap-1 text-[10px]">
              <CheckCircle2 className="text-foreground size-3 shrink-0" />
              {item.score}
            </Badge>
          </div>
          <div>
            <h4 className="text-foreground text-sm leading-snug font-medium">{item.title}</h4>
            <p className="text-muted-foreground mt-1.5 line-clamp-3 text-xs leading-relaxed">
              &ldquo;{item.snippet}&rdquo;
            </p>
          </div>
          <div className="pt-1">
            <Button variant="outline" size="sm" className="h-8 w-full gap-1.5 text-xs" asChild>
              <a href={item.url} target="_blank" rel="noreferrer">
                <span>Open verified source</span>
                <ExternalLink className="size-3" />
              </a>
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

const REAL_AI_MARKDOWN = `Modern generative architectures rely primarily on **multi-head self-attention mechanisms** [1] to build contextual representations across long token sequences. 

When integrated with **React Server Components** [2], full answers stream chunk-by-chunk to the client without incurring hefty JavaScript bundle costs. Additionally, adhering to strict accessibility guidelines [3] ensures that interactive preview popovers remain accessible for keyboard and screen reader navigation.

### Key Architectural Takeaways
- **Latency Optimization**: Speculative decoding and KV-caching minimize time-to-first-token.
- **Verification**: Grounding models cross-reference claims against indexed retrieval chunks [1].`;

export default function AiCitationPopover() {
  const [markdownText, setMarkdownText] = React.useState("");

  React.useEffect(() => {
    const chunks = REAL_AI_MARKDOWN.split(/(?<=\s)|(?<=\n)/);
    let chunkIndex = 0;

    const intervalId = setInterval(() => {
      if (chunkIndex >= chunks.length) {
        clearInterval(intervalId);
        return;
      }

      const nextChunk = chunks[chunkIndex];
      chunkIndex += 1;
      setMarkdownText((currentText) => currentText + nextChunk);
    }, 35);

    return () => clearInterval(intervalId);
  }, []);

  const renderCitationBadge = (id: number) => {
    return <CitationBadge id={id} key={id} />;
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
            <BookCheck className="text-foreground size-4" />
            <span className="text-foreground text-xs font-medium">AI Grounded Synthesis</span>
          </div>
          <span className="text-muted-foreground text-xs">Hover citations to preview</span>
        </div>

        {/* Real Markdown Answer Viewport */}
        <div className="text-foreground space-y-2.5 text-sm leading-relaxed [&>h3]:mt-4 [&>h3]:mb-2 [&>h3]:text-sm [&>h3]:font-medium [&>p]:mb-3 [&>p:last-child]:mb-0 [&>strong]:font-medium [&>ul]:mb-3 [&>ul]:list-disc [&>ul]:space-y-1 [&>ul]:pl-5">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ children }) => <p>{parseWithCitations(children)}</p>,
              li: ({ children }) => <li>{parseWithCitations(children)}</li>,
              strong: ({ children }) => <strong>{parseWithCitations(children)}</strong>,
            }}>
            {markdownText}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
