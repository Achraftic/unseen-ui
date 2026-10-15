import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllBlocks, getBlock } from "@/lib/registry";
import { PreviewClientWrapper } from "./preview-client-wrapper";
import { ThemeToggle } from "@/components/features/navigation";

interface PreviewPageProps {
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

export async function generateMetadata({ params }: PreviewPageProps): Promise<Metadata> {
  const { name } = await params;
  const block = getBlock(name);
  if (!block) return { title: "Block Not Found" };

  return {
    title: `Preview: ${block.title}`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { name } = await params;
  const block = getBlock(name);

  if (!block) {
    notFound();
  }

  return (
    <main
      id="main-content"
      className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-8">
      <h1 className="sr-only">{block.title || block.name} Component Preview</h1>
      <PreviewClientWrapper name={block.name} />
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
    </main>
  );
}
