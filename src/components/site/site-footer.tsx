import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full py-8 text-muted-foreground text-xs">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p>Built with standard Next.js, React 19, and Tailwind CSS. Open-source block registry.</p>
        <div className="flex items-center gap-4">
          <Link href="/docs" className="transition-colors hover:text-foreground">
            Documentation
          </Link>
          <Link href="/docs/quick-start" className="transition-colors hover:text-foreground">
            Quick Start
          </Link>
          <Link
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground">
            shadcn/ui
          </Link>
        </div>
      </div>
    </footer>
  );
}
