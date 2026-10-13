import type { Metadata } from "next";
import { codeToHtml } from "shiki";
import { DotGrid, JsonLd, getBreadcrumbSchema } from "@/components/site";
import { siteConfig } from "@/lib/site";
import { DotmatesCollection } from "@content/components/dotmates/dotmates-collection";
import { DotmatesRosterSection } from "./roster-section";
import { USAGE_EXAMPLES_DATA } from "./examples-data";
import { Bea, Juno, Moss, Otto, Pip, Rex,Nova, Zuri } from "@/components/dotmates";


const FLOATING_DOTMATES = [
  {
    Component: Moss,
    className: "-rotate-12 -translate-y-4 sm:-translate-y-7 md:-translate-y-10",
  },
  {
    Component: Bea,
    className: "rotate-12 -translate-y-3 sm:-translate-y-5 md:-translate-y-7",
  },
  {
    Component: Juno,
    className: "-rotate-6 -translate-y-1.5 sm:-translate-y-2 md:-translate-y-3",
  },
  {
    Component: Rex,
    className: "rotate-8 translate-y-1.5 sm:translate-y-2 md:translate-y-3",
  },
  {
    Component: Zuri,
    className: "rotate-6 -translate-y-1.5 sm:-translate-y-2 md:-translate-y-3",
  },
  {
    Component: Nova,
    className: "-rotate-12 -translate-y-3 sm:-translate-y-5 md:-translate-y-7",
  },
  {
    Component: Pip,
    className: "rotate-3 -translate-y-4 sm:-translate-y-7 md:-translate-y-10",
  },
];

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
          dark: "github-dark-default",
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
          <section className="mx-auto max-w-4xl text-center">
            <h1 className="mt-2 text-4xl tracking-tight sm:text-5xl md:text-6xl">
              Meet the DotMates
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-sm leading-relaxed md:text-base">
              10 charming, customizable SVG characters built for React 19 and Next.js. Parametric
              geometry, playful facial expressions, and zero external dependencies.
            </p>

            {/* Aligned Row of DotMates */}
            <div className="mt-8 flex items-center justify-center gap-1.5 sm:gap-3 md:gap-5">
              {FLOATING_DOTMATES.map(({ Component, className }, index) => (
                <div
                  key={index}
                  className={`size-11 sm:size-14 md:size-16 transition-transform duration-300 hover:scale-110 ${className}`}
                >
                  <Component className="size-full" />
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Studio Playground Section */}
          <section className="w-full">
            <DotmatesCollection />
          </section>

          {/* Individual Avatar Roster Cards Section */}
          <section className="w-full">
            <DotmatesRosterSection highlightedCodeMap={highlightedCodeMap} />
          </section>
        </div>
      </div>
    </>
  );
}
