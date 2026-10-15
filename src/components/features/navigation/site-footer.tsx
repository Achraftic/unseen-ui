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
      { label: "Components Guide", href: "/docs/components" },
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
        "relative w-full overflow-hidden bg-background text-muted-foreground",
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
              className="inline-flex items-center gap-2.5 font-medium text-base text-foreground tracking-tight">
              <Logo className="size-5 text-foreground" aria-hidden="true" />
              <span>{siteConfig.name}</span>
            </Link>

            <p className="max-w-xs text-muted-foreground text-xs leading-relaxed sm:text-sm">
              Modern UI blocks for React & Next.js. Free to use, easy to customize.
            </p>
          </div>

          {/* Directory Links */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="space-y-3 text-xs sm:text-sm">
              <h3 className="font-medium text-foreground text-xs uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground">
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
        <div className="mask-b-from-24 pointer-events-none relative flex select-none justify-center overflow-hidden pb-0">
          <Logo
            aria-hidden="true"
            className="-mb-[4%] size-64 text-foreground/[0.04] transition-all sm:-mb-[28%] sm:size-84 md:-mb-[32%] md:size-96 lg:-mb-[18%] lg:size-[28rem] dark:text-foreground/[0.035]"
          />
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
          <p className="text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>

          <div className="flex items-center gap-4 text-xs">
            <Link href="/docs" className="transition-colors hover:text-foreground">
              Docs
            </Link>
            <Link href="/changelog" className="transition-colors hover:text-foreground">
              Changelog
            </Link>
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground">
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
