import type { Metadata } from "next";
import { TemplateList } from "@/components/features/templates";
import { ComingSoon } from "@/components/features/feedback";
import { JsonLd, getBreadcrumbSchema } from "@/components/features/seo";
import { isRouteSoon } from "@/lib/nav";
import { siteConfig } from "@/lib/site";

const isTemplatesSoon = isRouteSoon("/templates");

export const metadata: Metadata = {
  title: isTemplatesSoon
    ? "Application Templates | Coming Soon | UnseenUI"
    : "Application Templates | UnseenUI",
  description:
    "Fully assembled layouts and flows built with Next.js, Tailwind CSS, and shadcn/ui. Launch dashboards, auth suites, and SaaS landing pages in minutes.",
  keywords: [
    "nextjs templates",
    "shadcn templates",
    "application layouts",
    "dashboard templates",
    "auth flows",
    "saas landing page",
    "react 19 templates",
  ],
  alternates: {
    canonical: "/templates",
  },
  openGraph: {
    title: `Application Templates | ${siteConfig.name}`,
    description:
      "Fully assembled layouts and flows built with Next.js, Tailwind CSS, and shadcn/ui. Launch dashboards, auth suites, and SaaS landing pages in minutes.",
    url: `${siteConfig.url}/templates`,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `Application Templates | ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Application Templates | ${siteConfig.name}`,
    description:
      "Fully assembled layouts and flows built with Next.js, Tailwind CSS, and shadcn/ui.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default function TemplatesPage() {
  const templatesStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Templates", url: "/templates" },
      ]),
      {
        "@type": "CollectionPage",
        name: "Application Templates",
        description:
          "Fully assembled layouts and flows built with Next.js, Tailwind CSS, and shadcn/ui.",
        url: `${siteConfig.url}/templates`,
      },
    ],
  };

  if (isTemplatesSoon) {
    return (
      <>
        <JsonLd data={templatesStructuredData} />
        <main className="flex min-h-[calc(100vh-14rem)] items-center justify-center">
          <ComingSoon
            title="Application Templates"
            badge="Coming Soon"
            description="Curated application templates and ready-to-deploy starter layouts built with Next.js, Tailwind CSS, and shadcn/ui are currently in active development."
            backHref="/"
            backLabel="Browse Blocks"
          />
        </main>
      </>
    );
  }

  return (
    <>
      <JsonLd data={templatesStructuredData} />
      <main className="min-h-screen">
        <section className="site-container site-hero-section text-center">
          <div className="mx-auto max-w-5xl">
            <h1 className="font-medium text-4xl tracking-tight sm:text-5xl">
              Application Templates
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Fully assembled layouts and complete application flows. Built with Next.js, Tailwind
              CSS, and shadcn/ui to help you ship modern web apps in minutes.
            </p>
          </div>
        </section>

        <section className="site-container site-section pt-0">
          <TemplateList />
        </section>
      </main>
    </>
  );
}
