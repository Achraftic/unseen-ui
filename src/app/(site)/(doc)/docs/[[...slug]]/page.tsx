import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import {
  getDocBySlug,
  getAllDocStaticParams,
  getDocMetadata,
  getDocStructuredData,
  REDIRECT_MAP,
} from "@/lib/docs";
import { JsonLd } from "@/components/features/seo";
import { mdxComponents } from "@/components/features/docs";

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

  const structuredData = getDocStructuredData(doc);

  return (
    <>
      <JsonLd data={structuredData} />
      <article className="w-full">
        <header className="mb-8 space-y-2 border-none py-0">
          <h1 className="text-foreground text-3xl font-medium tracking-tight sm:text-4xl">
            {doc.title}
          </h1>
          {doc.description && (
            <p className="text-muted-foreground max-w-3xl text-sm leading-relaxed sm:text-base">
              {doc.description}
            </p>
          )}
        </header>

        <div className="typeset typeset-docs w-full">
          <MDXRemote
            source={doc.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
          />
        </div>
      </article>
    </>
  );
}
