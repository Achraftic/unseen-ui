import React from "react";
import { siteConfig } from "@/lib/site";

export interface JsonLdProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  readonly data: Record<string, any> | ReadonlyArray<Record<string, any>>;
}


/**
 * Type-safe, safe JSON-LD structured data script renderer.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * WebSite schema with potentialAction (search)
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/favicon/icon1.png`,
      },
    },
  };
}

/**
 * Organization schema
 */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/favicon/icon1.png`,
    sameAs: [siteConfig.author.github, siteConfig.links.github],
    founder: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
  };
}

/**
 * Registry SoftwareApplication / WebApplication schema
 */
export function getRegistryApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    description: siteConfig.description,
    url: siteConfig.url,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
  };
}

/**
 * BreadcrumbList schema
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${siteConfig.url}${item.url}`,
    })),
  };
}

/**
 * CollectionPage schema for category streams
 */
export function getCategoryCollectionSchema(
  categoryName: string,
  categoryTitle: string,
  blocks: { name: string; title: string; category: string; description: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${categoryTitle} Blocks | ${siteConfig.name}`,
    description: `Browse ${blocks.length} pre-built, production-ready ${categoryTitle.toLowerCase()} component blocks for Next.js and React.`,
    url: `${siteConfig.url}/${categoryName}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blocks.map((block, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: block.title,
        url: `${siteConfig.url}/${block.category}/${block.name}`,
        description: block.description,
      })),
    },
  };
}

/**
 * SoftwareSourceCode / SoftwareApplication schema for individual component block pages
 */
export function getComponentBlockSchema(block: {
  name: string;
  title: string;
  description: string;
  category: string;
  dependencies: string[];
  registryDependencies: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: block.title,
    description: block.description,
    programmingLanguage: "TypeScript",
    runtimePlatform: "Next.js, React 19",
    codeRepository: siteConfig.links.github,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
    license: "https://opensource.org/licenses/MIT",
    url: `${siteConfig.url}/${block.category}/${block.name}`,
  };
}
