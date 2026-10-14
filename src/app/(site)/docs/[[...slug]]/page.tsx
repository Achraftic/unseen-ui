import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getCategories } from "@/lib/registry";
import {
  getDocBySlug,
  getAllDocStaticParams,
  getDocMetadata,
  getDocStructuredData,
  REDIRECT_MAP,
} from "@/lib/docs";
import { JsonLd } from "@/components/site/seo";
import { DocsSidebar, mdxComponents } from "@/components/site/docs";

interface DocsPageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

export async function generateStaticParams() {
  return getAllDocStaticParams();
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getDocMetadata(slug);
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug } = await params;
  const slugFirst = slug?.[0];

  // Backward-compatibility redirects for old component URLs
  if (slugFirst && REDIRECT_MAP[slugFirst]) {
    redirect(REDIRECT_MAP[slugFirst]);
  }

  const doc = getDocBySlug(slug);
  if (!doc) {
    notFound();
  }

  const categories = getCategories();
  const structuredData = getDocStructuredData(doc);

  return (
    <>
      <JsonLd data={structuredData} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Docs Sidebar Navigation */}
          <aside className="max-lg:hidden lg:col-span-3">
            <DocsSidebar currentPath={doc.path} categories={categories} />
          </aside>

          {/* Prose Content */}
          <article className="max-w-3xl lg:col-span-9">
            <header className="mb-6 space-y-1.5 border-none py-0">
              <h1 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
                {doc.title}
              </h1>
              {doc.description && (
                <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                  {doc.description}
                </p>
              )}
            </header>

            <MDXRemote
              source={doc.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                },
              }}
            />
          </article>
        </div>
      </div>
    </>
  );
}
