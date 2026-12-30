import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllBlocks, getBlock } from "@/lib/registry";
import { EmbedPreviewClient } from "./embed-preview-client";

interface EmbedPreviewPageProps {
  params: Promise<{
    name: string;
  }>;
}

export async function generateStaticParams() {
  const blocks = getAllBlocks();
  return blocks.map((block) => ({
    name: block.name,
  }));
}

export async function generateMetadata({ params }: EmbedPreviewPageProps): Promise<Metadata> {
  const { name } = await params;
  const block = getBlock(name);
  if (!block) return { title: "Block Not Found" };

  return {
    title: `Embed Preview: ${block.title}`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function EmbedPreviewPage({ params }: EmbedPreviewPageProps) {
  const { name } = await params;
  const block = getBlock(name);

  if (!block) {
    notFound();
  }

  return (
    <main id="main-content" className="bg-background min-h-full w-full overflow-x-hidden">
      <EmbedPreviewClient name={block.name} />
    </main>
  );
}
