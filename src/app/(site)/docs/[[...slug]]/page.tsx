import fs from "node:fs";
import path from "node:path";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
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
  return [
    { slug: [] },
    { slug: ["quick-start"] },
    { slug: ["components"] },
  ];
}

export async function generateMetadata({
  params,
}: DocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugKey = slug && slug.length > 0 ? slug.join("/") : "index";

  if (slugKey === "quick-start") {
    return {
      title: "Quick Start — ShadowUI",
      description: "Get up and running with ShadowUI in minutes.",
    };
  }
  if (slugKey === "components") {
    return {
      title: "Architecture & Blocks Overview — ShadowUI",
      description: "Overview of components, blocks, and templates.",
    };
  }

  return {
    title: "Documentation — ShadowUI",
    description: "Re-usable components and blocks built with Radix UI and Tailwind CSS.",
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
    h1: (props: any) => (
      <h1
        className="font-medium text-3xl tracking-tight text-foreground sm:text-4xl mb-4"
        {...props}
      />
    ),
    h2: (props: any) => (
      <h2
        className="font-medium text-2xl tracking-tight text-foreground mt-10 mb-4"
        {...props}
      />
    ),
    h3: (props: any) => (
      <h3
        className="font-medium text-lg text-foreground mt-6 mb-2"
        {...props}
      />
    ),
    p: (props: any) => (
      <p
        className="text-sm text-muted-foreground leading-relaxed mb-4"
        {...props}
      />
    ),
    ul: (props: any) => (
      <ul
        className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground mb-4"
        {...props}
      />
    ),
    ol: (props: any) => (
      <ol
        className="list-decimal pl-5 space-y-1.5 text-sm text-muted-foreground mb-4"
        {...props}
      />
    ),
    li: (props: any) => <li className="leading-relaxed" {...props} />,
    a: (props: any) => (
      <Link
        className="font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
        {...props}
      />
    ),
    pre: (props: any) => (
      <pre
        className="my-4 overflow-x-auto rounded-xl border border-border preview-card bg-card p-4 text-xs font-mono text-foreground"
        {...props}
      />
    ),
    code: (props: any) => (
      <code
        className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-foreground"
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
              <h4 className="font-medium text-xs text-foreground uppercase tracking-wider mb-2">
                Getting Started
              </h4>
              <nav className="space-y-1 text-xs">
                <Link
                  href="/docs"
                  className={`block rounded-lg px-3 py-1.5 transition-colors ${
                    fileName === "index.mdx"
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Introduction
                </Link>
                <Link
                  href="/docs/quick-start"
                  className={`block rounded-lg px-3 py-1.5 transition-colors ${
                    fileName === "quick-start.mdx"
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Quick Start
                </Link>
                <Link
                  href="/docs/components"
                  className={`block rounded-lg px-3 py-1.5 transition-colors ${
                    fileName === "components.mdx"
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Architecture
                </Link>
              </nav>
            </div>

            <div>
              <h4 className="font-medium text-xs text-foreground uppercase tracking-wider mb-2">
                Registry Categories
              </h4>
              <nav className="max-h-[360px] space-y-1 overflow-y-auto text-xs pr-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={`/${cat.name}`}
                    className="flex items-center justify-between rounded-lg px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors capitalize"
                  >
                    <span>{cat.title}</span>
                    <span className="font-mono text-[10px] text-muted-foreground/60">
                      {cat.count}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Prose Content */}
        <article className="lg:col-span-9 max-w-3xl">
          <MDXRemote source={content} components={customComponents} />
        </article>
      </div>
    </div>
  );
}
