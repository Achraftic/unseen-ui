import { createOgImageResponse, ogImageSize, ogImageContentType } from "@/lib/og-image-layout";

export const runtime = "nodejs";
export const alt = "ShadowUI | Production-Ready shadcn/ui Blocks Registry";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpenGraphImage() {
  return createOgImageResponse({
    badge: "shadcn/ui Block Registry",
    title: "Production-Ready Blocks for Next.js & React",
    subtitle:
      "Clean, accessible UI components with live previews and one-command shadcn CLI installation.",
    metaItems: ["40+ Component Blocks", "17 Categories", "React 19 & Next.js 16"],
    badges: ["npx shadcn add @shadow-ui/..."],
  });
}
