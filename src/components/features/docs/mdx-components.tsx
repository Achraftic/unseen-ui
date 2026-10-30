import * as React from "react";
import Link from "next/link";
import { codeToHtml } from "shiki";
import { CodeSnippet } from "@/components/features/block-preview/code-snippet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

function extractText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    if (props?.children) {
      return extractText(props.children);
    }
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  return "";
}

function extractLanguage(node: React.ReactNode): string {
  if (React.isValidElement(node)) {
    const props = node.props as { className?: string; children?: React.ReactNode };
    if (props?.className) {
      const match = props.className.match(/language-([a-zA-Z0-9_-]+)/);
      if (match) return match[1];
    }
    if (props?.children) {
      return extractLanguage(props.children);
    }
  }
  if (Array.isArray(node)) {
    for (const child of node) {
      const lang = extractLanguage(child);
      if (lang !== "text") return lang;
    }
  }
  return "text";
}

function normalizeLang(lang: string): string {
  const l = lang.toLowerCase();
  if (l === "sh" || l === "shell" || l === "zsh") return "bash";
  if (l === "js") return "javascript";
  if (l === "ts") return "typescript";
  return l;
}

async function MdxPre({ children, className, ...props }: React.ComponentProps<"pre">) {
  const textContent = extractText(children);
  const rawLang = extractLanguage(children);
  const lang = normalizeLang(rawLang);

  let codeHtml = "";
  if (textContent.trim()) {
    try {
      codeHtml = await codeToHtml(textContent.trim(), {
        lang: lang === "text" ? "bash" : lang,
        themes: {
          light: "github-light",
          dark: "github-dark",
        },
        defaultColor: false,
      });
    } catch {
      codeHtml = "";
    }
  }

  return (
    <CodeSnippet code={textContent} codeHtml={codeHtml} className="my-5" maxHeight="max-h-[550px]">
      {!codeHtml && (
        <pre className="text-foreground overflow-x-auto font-mono text-xs" {...props}>
          {children}
        </pre>
      )}
    </CodeSnippet>
  );
}

export const mdxComponents = {
  h1: (props: React.ComponentProps<"h1">) => (
    <h1
      className="text-foreground mb-3 text-2xl font-medium tracking-tight sm:text-3xl"
      {...props}
    />
  ),
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="text-foreground mt-8 mb-3 scroll-mt-20 text-lg font-medium tracking-tight sm:text-xl"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3
      className="text-foreground mt-5 mb-2 scroll-mt-20 text-sm font-medium sm:text-base"
      {...props}
    />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="text-muted-foreground mb-3 text-sm leading-relaxed" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="text-muted-foreground mb-3 list-disc space-y-1 pl-5 text-sm" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol className="text-muted-foreground mb-3 list-decimal space-y-1 pl-5 text-sm" {...props} />
  ),
  li: (props: React.ComponentProps<"li">) => <li className="leading-relaxed" {...props} />,
  a: ({ href = "#", ...props }: React.ComponentProps<"a">) => (
    <Link
      href={href}
      className="border-foreground/60 text-foreground hover:border-foreground hover:text-muted-foreground border-b font-medium transition-colors"
      {...props}
    />
  ),
  pre: MdxPre,
  code: ({ className, ...props }: React.ComponentProps<"code">) => {
    const isCodeBlock = className?.includes("language-");
    if (isCodeBlock) {
      return <code className={cn("font-mono text-xs", className)} {...props} />;
    }
    return (
      <code
        className={cn(
          "border-border/70 bg-muted/60 text-foreground rounded-md border px-1.5 py-0.5 font-mono text-[12.5px]",
          className,
        )}
        {...props}
      />
    );
  },
  table: (props: React.ComponentProps<"table">) => (
    <div className="border-border bg-card text-card-foreground my-4 overflow-hidden rounded-xl border">
      <Table {...props} />
    </div>
  ),
  thead: (props: React.ComponentProps<"thead">) => (
    <TableHeader className="bg-muted/40 text-foreground font-medium" {...props} />
  ),
  tbody: (props: React.ComponentProps<"tbody">) => <TableBody {...props} />,
  tr: (props: React.ComponentProps<"tr">) => <TableRow {...props} />,
  th: (props: React.ComponentProps<"th">) => (
    <TableHead
      className="text-foreground h-9 px-3.5 py-2 text-xs font-medium tracking-wider uppercase"
      {...props}
    />
  ),
  td: (props: React.ComponentProps<"td">) => (
    <TableCell
      className="text-muted-foreground px-3.5 py-2.5 align-top text-xs leading-relaxed whitespace-normal sm:text-sm"
      {...props}
    />
  ),
  Tabs: (props: React.ComponentProps<typeof Tabs>) => (
    <Tabs className={cn("my-4 w-full", props.className)} {...props} />
  ),
  TabsList: (props: React.ComponentProps<typeof TabsList>) => (
    <TabsList
      className={cn(
        "bg-muted text-muted-foreground inline-flex h-8 items-center justify-start rounded-lg p-0.5",
        props.className,
      )}
      {...props}
    />
  ),
  TabsTrigger: (props: React.ComponentProps<typeof TabsTrigger>) => (
    <TabsTrigger
      className={cn(
        "data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:bg-card dark:data-[state=active]:text-card-foreground rounded-md px-2.5 py-1 text-xs font-medium transition-all data-[state=active]:shadow-xs",
        props.className,
      )}
      {...props}
    />
  ),
  TabsContent: (props: React.ComponentProps<typeof TabsContent>) => (
    <TabsContent className={cn("mt-3 space-y-3 outline-none", props.className)} {...props} />
  ),
};

export default mdxComponents;
