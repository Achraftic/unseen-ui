import * as React from "react";
import Link from "next/link";
import { CopyButton } from "@/components/site/preview/copy-button";
import { cn } from "@/lib/utils";

function extractText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    if (props && props.children) {
      return extractText(props.children);
    }
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  return "";
}

function MdxPre({ children, className, ...props }: React.ComponentProps<"pre">) {
  const textContent = extractText(children);

  return (
    <div className="group relative my-4">
      {textContent && (
        <div className="absolute top-2.5 right-2.5 z-10 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <CopyButton
            value={textContent}
            variant="ghost"
            size="icon"
            className="size-7 bg-muted/80 backdrop-blur-xs"
          />
        </div>
      )}
      <pre
        className={cn(
          "preview-card overflow-x-auto rounded-xl border border-border bg-card p-4 font-mono text-foreground text-sm",
          className,
        )}
        {...props}>
        {children}
      </pre>
    </div>
  );
}

export const mdxComponents = {
  h1: (props: React.ComponentProps<"h1">) => (
    <h1
      className="mb-4 font-medium text-3xl text-foreground tracking-tight sm:text-4xl"
      {...props}
    />
  ),
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="mt-10 mb-4 scroll-mt-20 font-medium text-2xl text-foreground tracking-tight"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3
      className="mt-6 mb-2 scroll-mt-20 font-medium text-foreground text-lg"
      {...props}
    />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mb-4 text-muted-foreground text-sm leading-relaxed" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mb-4 list-disc space-y-1.5 pl-5 text-muted-foreground text-sm" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol className="mb-4 list-decimal space-y-1.5 pl-5 text-muted-foreground text-sm" {...props} />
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
  code: (props: React.ComponentProps<"code">) => (
    <code
      className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-foreground text-sm"
      {...props}
    />
  ),
};

export default mdxComponents;
