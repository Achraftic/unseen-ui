/**
 * @title "Studio Typographic Footer"
 * @description "Creative studio footer with oversized background typography watermark and quick actions."
 */

import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer01() {
  return (
    <footer className="relative w-full overflow-hidden rounded-2xl  text-muted-foreground">
      <div className="relative z-10 grid grid-cols-1 items-start gap-8 px-6 pt-10 pb-8 sm:px-10 md:grid-cols-3">
        {/* Left section: Brand & Bio */}
        <div className="space-y-3">
          <h2 className="font-medium text-2xl text-foreground tracking-tight">DesignStudio</h2>
          <p className="max-w-xs text-muted-foreground text-sm leading-relaxed">
            Creative design studio crafting thoughtful, timeless visuals that help brands grow.
          </p>
        </div>

        {/* Center links */}
        <div className="flex flex-col space-y-2.5 text-sm">
          <h3 className="font-medium text-foreground text-xs uppercase tracking-wider">Links</h3>
          <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            About
          </a>
          <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            Services
          </a>
          <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            Portfolio
          </a>
          <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            Contact
          </a>
        </div>

        {/* Right social / CTA */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-medium text-foreground text-xs uppercase tracking-wider">Connect</h3>
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground">
              <FacebookIcon className="size-4" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground">
              <InstagramIcon className="size-4" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground">
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href="#"
              aria-label="Email"
              className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground">
              <Mail className="size-4" />
            </a>
          </div>
          <Button variant="secondary" size="default" className="w-fit">
            Get in Touch
          </Button>
        </div>
      </div>

      {/* Giant architectural watermark typography */}
      <div className="pointer-events-none relative select-none overflow-hidden pb-0">
        <h2 className="-mb-3 text-center font-bold text-6xl text-foreground/[0.04] leading-none tracking-tighter sm:-mb-16 sm:text-8xl md:text-9xl lg:text-[12rem]">
          DesignStudio
        </h2>
      </div>
    </footer>
  );
}
