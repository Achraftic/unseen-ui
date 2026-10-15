import type { Metadata } from "next";
import { codeToHtml } from "shiki";
import { DotGrid } from "@/components/features/backgrounds";
import { JsonLd, getBreadcrumbSchema } from "@/components/features/seo";
import { siteConfig } from "@/lib/site";
import { DotmatesCollection } from "@content/components/dotmates/dotmates-collection";
import { DotmatesHeroSection } from "./hero-section";
import { DotmatesRosterSection } from "./roster-section";
import { DotmatesUsageExamples } from "./usage-examples";
import { USAGE_EXAMPLES_DATA } from "./examples-data";

export const metadata: Metadata = {
  title: "DotMates | Expressive Vector Avatars | UnseenUI",
  description:
    "20 expressive SVG character avatars with parametric shapes, customizable color palettes, and emotional expressions for React 19 and Next.js.",
  keywords: [
    "dotmates",
    "avatar components",
    "svg avatars",
    "react avatar characters",
    "shadcn avatars",
    "vector illustrations",
    "tailwind avatars",
  ],
  alternates: {
    canonical: "/dotmates",
  },
  openGraph: {
    title: `DotMates Vector Avatars | ${siteConfig.name}`,
    description:
      "20 expressive SVG character avatars with parametric shapes, customizable color palettes, and emotional expressions for React 19 and Next.js.",
    url: `${siteConfig.url}/dotmates`,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `DotMates Vector Avatars | ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `DotMates Vector Avatars | ${siteConfig.name}`,
    description:
      "10 expressive SVG character avatars with parametric shapes, customizable color palettes, and emotional expressions for React 19 and Next.js.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default async function DotmatesPage() {
  const highlightedCodeMap: Record<string, string> = {};
  await Promise.all(
    USAGE_EXAMPLES_DATA.map(async (ex) => {
      highlightedCodeMap[ex.id] = await codeToHtml(ex.code.trim(), {
        lang: "tsx",
        themes: {
          light: "github-light",
          dark: "github-dark",
        },
        defaultColor: false,
      });
    }),
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "DotMates", url: "/dotmates" },
      ]),
      {
        "@type": "CollectionPage",
        name: "DotMates Vector Avatars",
        description:
          "10 expressive SVG character avatars with parametric shapes, customizable color palettes, and emotional expressions.",
        url: `${siteConfig.url}/dotmates`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <div className="relative min-h-screen overflow-hidden">
        {/* Ambient architectural DotGrid background */}
        <DotGrid
          gap={26}
          dotSize={2}
          proximity={130}
          className="absolute inset-x-0 -top-14 h-full w-full"
        />

        <div className="site-container relative flex flex-col gap-12 py-12 sm:gap-16 sm:py-16">
          {/* Hero Section */}
          <DotmatesHeroSection />

          {/* Interactive Studio Playground Section */}
          <section className="w-full">
            <DotmatesCollection />
          </section>

          {/* Individual Avatar Roster Cards Section */}
          <section className="w-full">
            <DotmatesRosterSection />
          </section>

          {/* Usage & Code Examples Section */}
          <section className="w-full">
            <DotmatesUsageExamples highlightedCodeMap={highlightedCodeMap} />
          </section>
        </div>
      </div>
    </>
  );
}
