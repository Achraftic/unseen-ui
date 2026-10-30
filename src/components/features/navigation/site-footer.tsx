import Link from "next/link";
import Logo from "@/components/features/brand/logo";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export interface SiteFooterProps {
  readonly className?: string;
}

const FOOTER_SECTIONS = [
  {
    title: "Registry Blocks",
    links: [
      { label: "All Blocks", href: "/" },
      { label: "AI Elements", href: "/ai-elements" },
      { label: "Buttons", href: "/buttons" },
      { label: "Cards", href: "/card" },
      { label: "Headers", href: "/header" },
      { label: "Footers", href: "/footer" },
      { label: "Templates", href: "/templates" },
    ],
  },
  {
    title: "Documentation",
    links: [
      { label: "Introduction", href: "/docs" },
      { label: "Quick Start", href: "/docs/quick-start" },
      { label: "MCP Server", href: "/docs/mcp" },
      { label: "Changelog", href: "/changelog" },
      { label: "shadcn/ui", href: siteConfig.links.shadcn, external: true },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "GitHub", href: siteConfig.links.github, external: true },
      { label: "X", href: siteConfig.socials.twitterUrl, external: true },
      { label: "Author", href: siteConfig.author.url, external: true },
      {
        label: "CLI Package",
        href: "https://www.npmjs.com/package/@unseen-ui/cli",
        external: true,
      },
    ],
  },
];

export function SiteFooter({ className }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        "bg-background text-muted-foreground relative w-full overflow-hidden",
        className,
      )}>
      <div className="site-container relative z-10 flex flex-col gap-14 pt-[var(--section-py)] pb-10">
        {/* Main Grid: Brand & Directory Links */}
        <h2 className="sr-only">Footer Directory</h2>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-6">
          {/* Brand & Bio */}
          <div className="space-y-4 md:col-span-3">
            <Link
              href="/"
              className="text-foreground inline-flex items-center gap-2.5 text-base font-medium tracking-tight">
              <Logo className="text-foreground size-5" aria-hidden="true" />
              <span>{siteConfig.name}</span>
            </Link>

            <p className="text-muted-foreground max-w-xs text-xs leading-relaxed sm:text-sm">
              Modern UI blocks for React & Next.js. Free to use, easy to customize.
            </p>
          </div>

          {/* Directory Links */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="space-y-3 text-xs sm:text-sm">
              <h3 className="text-foreground text-xs font-medium tracking-wider uppercase">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors">
                      <span>{link.label}</span>
                      {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Metadata Bar */}
        <div className="pointer-events-none relative flex justify-center overflow-hidden mask-b-from-24 pb-0 select-none">
          <Logo
            aria-hidden="true"
            className="text-foreground/[0.04] dark:text-foreground/[0.035] -mb-[4%] size-64 transition-all sm:-mb-[28%] sm:size-84 md:-mb-[32%] md:size-96 lg:-mb-[18%] lg:size-[28rem]"
          />
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
          <p className="text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>

          <div className="flex items-center gap-4 text-xs">
            <Link href="/docs" className="hover:text-foreground transition-colors">
              Docs
            </Link>
            <Link href="/changelog" className="hover:text-foreground transition-colors">
              Changelog
            </Link>
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground transition-colors">
              <span>GitHub</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Giant Architectural Watermark Logo in Bottom - Half Submerged with Muted Low Opacity */}
    </footer>
  );
}
