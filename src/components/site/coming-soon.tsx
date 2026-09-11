import type * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PrimaryBtn, SecondaryBtn } from "@/components/core";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { DotGrid } from "./dot-grid-background";

export interface ComingSoonProps {
  /** Title of the upcoming section or page */
  readonly title?: string;
  /** Subtitle / description explaining what's being built */
  readonly description?: string;
  /** Badge text (defaults to "Coming Soon") */
  readonly badge?: string;
  /** Primary action URL (defaults to "/") */
  readonly backHref?: string;
  /** Primary action button label (defaults to "Browse Components") */
  readonly backLabel?: string;
  /** Optional secondary action slot or boolean to show GitHub link */
  readonly showSecondaryAction?: boolean;
  /** Optional custom secondary action */
  readonly secondaryAction?: React.ReactNode;
  /** Whether to show the dot background pattern (defaults to true) */
  readonly showDotPattern?: boolean;
  /** Optional custom content slot below the description */
  readonly children?: React.ReactNode;
  /** Optional additional class name for container */
  readonly className?: string;
}

export function ComingSoon({
  title = "Coming Soon",
  description = "This section is currently under active development. Production-ready components and resources will be released here soon.",
  badge = "In Development",
  backHref = "/",
  backLabel = "Browse Components",
  showSecondaryAction = true,
  secondaryAction,
  showDotPattern = true,
  children,
  className,
}: ComingSoonProps) {
  return (
    <div
      className={cn(
        "relative mx-auto flex min-h-[50vh] max-w-6xl w-full  flex-col items-center justify-center px-4 py-16 text-center sm:py-24",
        className,
      )}>
     
      {showDotPattern && (
        <DotGrid
          gap={26}
          dotSize={2}
          proximity={130}
          className="absolute inset-0  h-full w-full"
        />
      )}

      {/* Status indicator badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-medium text-muted-foreground text-xs">
        <span className="size-1.5 rounded-full bg-primary" />
        <span>{badge}</span>
      </div>

      {/* Title */}
      <h1 className="mt-5 font-medium text-3xl text-foreground tracking-tight sm:text-4xl ">
        {title}
      </h1>

      {/* Description */}
      <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground leading-relaxed ">
        {description}
      </p>

      {/* Optional custom slot */}
      {children && <div className="mt-6 w-full">{children}</div>}

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <PrimaryBtn  size="sm" asChild>
          <Link href={backHref}>
            <span>{backLabel}</span>
            <ArrowRight className="size-4" />
          </Link>
        </PrimaryBtn>

        {secondaryAction ??
          (showSecondaryAction && (
            <SecondaryBtn size="sm" asChild>
              <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
                View on GitHub
              </Link>
            </SecondaryBtn>
          ))}
      </div>
    </div>
  );
}

export default ComingSoon;
