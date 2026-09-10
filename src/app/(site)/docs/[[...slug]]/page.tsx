import fs from "node:fs";
import path from "node:path";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import type * as React from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getCategories } from "@/lib/registry";

interface DocsPageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

const DOCS_DIR = path.join(process.cwd(), "content/docs");

// Map legacy doc URLs to modern category block routes
const REDIRECT_MAP: Record<string, string> = {
  login: "/login",
  card: "/card",
  faqs: "/faqs",
  header: "/header",
  "ai-elements": "/chat",
  button: "/buttons",
  checkbox: "/forms",
  input: "/forms",
};

export async function generateStaticParams() {
  return [{ slug: [] }, { slug: ["quick-start"] }, { slug: ["components"] }];
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugKey = slug && slug.length > 0 ? slug.join("/") : "index";

  if (slugKey === "quick-start") {
    return {
      title: "Quick Start | ShadowUI",
      description: "Start building faster with ShadowUI components and blocks in minutes.",
    };
  }
  if (slugKey === "components") {
    return {
      title: "Architecture & Blocks Overview | ShadowUI",
      description:
        "Detailed overview of component primitives, block layouts, and full-page templates.",
    };
  }

  return {
    title: "Documentation | ShadowUI",
    description:
      "Production-ready, accessible UI components and blocks built with Radix UI and Tailwind CSS.",
  };
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug } = await params;
  const slugFirst = slug?.[0];

  // Backward-compatibility redirects for old component URLs
  if (slugFirst && REDIRECT_MAP[slugFirst]) {
    redirect(REDIRECT_MAP[slugFirst]);
  }

  // Determine which prose markdown file to read
  let fileName = "index.mdx";
  if (slugFirst === "quick-start") {
    fileName = "quick-start.mdx";
  } else if (slugFirst === "components") {
    fileName = "components.mdx";
  } else if (slug && slug.length > 0) {
    notFound();
  }

  const filePath = path.join(DOCS_DIR, fileName);
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const source = fs.readFileSync(filePath, "utf-8");

  // Strip frontmatter manually if present for clean rendering
  const content = source.replace(/^---[\s\S]*?---/, "").trim();

  const categories = getCategories();

  const customComponents = {
    h1: (props: React.ComponentProps<"h1">) => (
      <h1
        className="mb-4 font-medium text-3xl text-foreground tracking-tight sm:text-4xl"
        {...props}
      />
    ),
    h2: (props: React.ComponentProps<"h2">) => (
      <h2 className="mt-10 mb-4 font-medium text-2xl text-foreground tracking-tight" {...props} />
    ),
    h3: (props: React.ComponentProps<"h3">) => (
      <h3 className="mt-6 mb-2 font-medium text-foreground text-lg" {...props} />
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
        className="font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
        {...props}
      />
    ),
    pre: (props: React.ComponentProps<"pre">) => (
      <pre
        className="preview-card my-4 overflow-x-auto rounded-xl border border-border bg-card p-4 font-mono text-foreground text-sm"
        {...props}
      />
    ),
    code: (props: React.ComponentProps<"code">) => (
      <code
        className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-foreground text-sm"
        {...props}
      />
    ),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Docs Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-6">
            <div>
              <h4 className="mb-2 font-medium text-foreground text-sm uppercase tracking-wider">
                Getting Started
              </h4>
              <nav className="space-y-1 text-sm">
                <Link
                  href="/docs"
                  className={`block rounded-lg px-3 py-1.5 transition-colors ${
                    fileName === "index.mdx"
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}>
                  Introduction
                </Link>
                <Link
                  href="/docs/quick-start"
                  className={`block rounded-lg px-3 py-1.5 transition-colors ${
                    fileName === "quick-start.mdx"
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}>
                  Quick Start
                </Link>
                <Link
                  href="/docs/components"
                  className={`block rounded-lg px-3 py-1.5 transition-colors ${
                    fileName === "components.mdx"
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}>
                  Architecture
                </Link>
              </nav>
            </div>

            <div>
              <h4 className="mb-2 font-medium text-foreground text-sm uppercase tracking-wider">
                Registry Categories
              </h4>
              <nav className="max-h-[360px] space-y-1 overflow-y-auto pr-2 text-sm">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={`/${cat.name}`}
                    className="flex items-center justify-between rounded-lg px-3 py-1.5 text-muted-foreground capitalize transition-colors hover:text-foreground">
                    <span>{cat.title}</span>
                    <span className="font-mono text-muted-foreground/60">{cat.count}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Prose Content */}
        <article className="max-w-3xl lg:col-span-9">
          <MDXRemote source={content} components={customComponents} />
        </article>
      </div>
    </div>
  );
}
