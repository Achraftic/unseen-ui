export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export const siteConfig = {
  name: "ShadowUI",
  shortName: "ShadowUI",
  title: "ShadowUI | Production-Ready shadcn/ui Blocks Registry",
  description:
    "Free, open-source React 19 and Next.js 16 component blocks. Inspect live previews, copy TypeScript source, and install directly via the shadcn CLI.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shadow-ui.com",
  author: {
    name: "Achraf Tichirra",
    url: "https://github.com/Achraftic",
    github: "https://github.com/Achraftic",
  },
  links: {
    github: "https://github.com/Achraftic/ShadowUI",
    shadcn: "https://ui.shadcn.com",
  },
  navItems: [
    { label: "Blocks", href: "/" },
    { label: "Templates", href: "/templates" },
    { label: "Docs", href: "/docs" },
  ] as const satisfies readonly NavItem[],
  keywords: [
    "shadcn",
    "shadcn ui",
    "shadcn blocks",
    "tailwind css",
    "tailwind v4",
    "nextjs 16",
    "react 19",
    "component registry",
    "ui blocks",
    "copy paste components",
    "radix ui",
    "open source ui",
    "web development",
    "design system",
  ],
};

