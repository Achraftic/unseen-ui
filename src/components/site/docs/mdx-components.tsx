import * as React from "react";
import Link from "next/link";
import { codeToHtml } from "shiki";
import { CopyButton } from "@/components/site/preview/copy-button";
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
    <div className="group relative my-5 overflow-hidden rounded-xl border border-border bg-muted/20">
      {textContent && (
        <div className="absolute top-2.5 right-3 z-10 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
          <CopyButton
            value={textContent}
            variant="ghost"
            size="icon"
            className="size-7 bg-muted/80 backdrop-blur-xs hover:bg-muted"
          />
        </div>
      )}
      <div className="max-h-[550px] overflow-x-auto p-4 font-mono text-xs leading-relaxed">
        {codeHtml ? (
          <div
            className="[&_.shiki]:bg-transparent [&_pre]:bg-transparent [&_pre]:p-0 [&_code]:font-mono [&_code]:text-xs"
            dangerouslySetInnerHTML={{ __html: codeHtml }}
          />
        ) : (
          <pre className="overflow-x-auto font-mono text-foreground text-xs" {...props}>
            {children}
          </pre>
        )}
      </div>
    </div>
  );
}

export const mdxComponents = {
  h1: (props: React.ComponentProps<"h1">) => (
    <h1
      className="mb-3 font-medium text-2xl text-foreground tracking-tight sm:text-3xl"
      {...props}
    />
  ),
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="mt-8 mb-3 scroll-mt-20 font-medium text-lg text-foreground tracking-tight sm:text-xl"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3
      className="mt-5 mb-2 scroll-mt-20 font-medium text-foreground text-sm sm:text-base"
      {...props}
    />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mb-3 text-muted-foreground text-sm leading-relaxed" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mb-3 list-disc space-y-1 pl-5 text-muted-foreground text-sm" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol className="mb-3 list-decimal space-y-1 pl-5 text-muted-foreground text-sm" {...props} />
  ),
  li: (props: React.ComponentProps<"li">) => <li className="leading-relaxed" {...props} />,
  a: ({ href = "#", ...props }: React.ComponentProps<"a">) => (
    <Link
      href={href}
      className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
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
          "rounded-md border border-border/70 bg-muted/60 px-1.5 py-0.5 font-mono text-[12.5px] text-foreground",
          className,
        )}
        {...props}
      />
    );
  },
  table: (props: React.ComponentProps<"table">) => (
    <div className="my-4 overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
      <Table {...props} />
    </div>
  ),
  thead: (props: React.ComponentProps<"thead">) => (
    <TableHeader className="bg-muted/40 font-medium text-foreground" {...props} />
  ),
  tbody: (props: React.ComponentProps<"tbody">) => <TableBody {...props} />,
  tr: (props: React.ComponentProps<"tr">) => <TableRow {...props} />,
  th: (props: React.ComponentProps<"th">) => (
    <TableHead
      className="h-9 px-3.5 py-2 font-medium text-foreground text-xs uppercase tracking-wider"
      {...props}
    />
  ),
  td: (props: React.ComponentProps<"td">) => (
    <TableCell
      className="whitespace-normal px-3.5 py-2.5 align-top text-muted-foreground text-xs sm:text-sm leading-relaxed"
      {...props}
    />
  ),
  Tabs: (props: React.ComponentProps<typeof Tabs>) => (
    <Tabs className={cn("my-4 w-full", props.className)} {...props} />
  ),
  TabsList: (props: React.ComponentProps<typeof TabsList>) => (
    <TabsList
      className={cn(
        "inline-flex h-8 items-center justify-start rounded-lg bg-muted p-0.5 text-muted-foreground",
        props.className,
      )}
      {...props}
    />
  ),
  TabsTrigger: (props: React.ComponentProps<typeof TabsTrigger>) => (
    <TabsTrigger
      className={cn(
        "rounded-md px-2.5 py-1 text-xs font-medium transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs dark:data-[state=active]:bg-card dark:data-[state=active]:text-card-foreground",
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
