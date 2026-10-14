import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getCategories, getCategory } from "@/lib/registry";
import { siteConfig } from "@/lib/site";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((cat) => ({
    category: cat.name,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Category Not Found" };

  const title = `${cat.title} Blocks`;
  const description = `Browse ${cat.count} pre-built ${cat.title.toLowerCase()} UI component blocks with live previews, source code, and shadcn CLI install commands.`;

  return {
    title,
    description,
    keywords: [
      `${cat.title.toLowerCase()} components`,
      `${cat.title.toLowerCase()} blocks`,
      "shadcn blocks",
      "react 19",
      "nextjs 16",
      "tailwind css",
    ],
    alternates: {
      canonical: `/${cat.name}`,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/${cat.name}`,
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/${cat.name}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${cat.title} Blocks | ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [`${siteConfig.url}/${cat.name}/opengraph-image`],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) {
    notFound();
  }

  const primaryBlockName = cat.blocks[0] || cat.name;
  redirect(`/${cat.name}/${primaryBlockName}`);
}
