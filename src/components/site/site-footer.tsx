import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full py-8 text-muted-foreground text-xs">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="text-center sm:text-left">
          Built by{" "}
          <Link
            href="https://github.com/Achraftic"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground">
            Achraf Tichirra
          </Link>
          . Open-source shadcn/ui block registry for Next.js 16 and React 19.
        </p>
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
