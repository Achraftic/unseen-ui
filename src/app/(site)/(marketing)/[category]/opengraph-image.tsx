import { createOgImageResponse, ogImageSize, ogImageContentType } from "@/lib/og-image-layout";
import { getCategory } from "@/lib/registry";

export const runtime = "nodejs";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function CategoryOpenGraphImage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);

  const title = cat ? `${cat.title} Blocks` : `${category} Blocks`;
  const count = cat ? cat.count : 0;
  const countLabel = `${count} ${count === 1 ? "Component Block" : "Component Blocks"}`;
  const subtitle = `Explore ${count} production-ready, beautifully designed ${title.toLowerCase()} for Next.js 16 and React 19.`;

  return createOgImageResponse({
    badge: countLabel,
    title,
    subtitle,
    cliCommand: "npx shadcn@latest add @unseen-ui/<name>",
    badges: ["Next.js 16", "React 19", "Tailwind v4"],
  });
}
