import Link from "next/link";
import Logo from "@/components/core/logo";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6 md:gap-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-medium text-sm tracking-tight text-foreground"
          >
            <Logo className="size-5 text-foreground" />
            <span>ShadowUI</span>
          </Link>

          <nav className="flex items-center gap-5 text-xs font-medium text-muted-foreground">
            <Link
              href="/"
              className="transition-colors hover:text-foreground"
            >
              Groups
            </Link>
            <Link
              href="/card"
              className="transition-colors hover:text-foreground"
            >
              Cards
            </Link>
            <Link
              href="/docs"
              className="transition-colors hover:text-foreground"
            >
              Docs
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="https://github.com/ephraimduncan/blocks"
            target="_blank"
            rel="noreferrer"
            className="hidden text-xs font-medium text-muted-foreground hover:text-foreground sm:block"
          >
            GitHub
          </Link>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
