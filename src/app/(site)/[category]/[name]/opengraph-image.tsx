import { createOgImageResponse, ogImageSize, ogImageContentType } from "@/lib/og-image-layout";
import { getBlock } from "@/lib/registry";

export const runtime = "nodejs";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function BlockOpenGraphImage({
  params,
}: {
  params: Promise<{ category: string; name: string }>;
}) {
  const { name, category } = await params;
  const block = getBlock(name);

  const title = block?.title || name;
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
  const description =
    block?.description?.replace(/—/g, " - ") ||
    `Production-ready ${categoryTitle} block for React 19 and Next.js 16.`;

  return createOgImageResponse({
    badge: `${categoryTitle} Component`,
    title,
    subtitle: description,
    cliCommand: `npx shadcn@latest add @shadow-ui/${name}`,
    badges: ["Next.js 16", "React 19", "Tailwind v4"],
  });
}
