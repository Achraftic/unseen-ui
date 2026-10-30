/**
 * @title "Outlined Stroke 404"
 * @description "Bold architectural 404 block with giant stroked typography, contextual status labels, and quick action bar."
 */
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound04() {
  return (
    <div className="bg-background relative flex min-h-max w-full flex-col justify-between overflow-hidden rounded-2xl p-4 select-none sm:p-10 md:p-14 lg:min-h-[620px]">
      <div className="space-y-2 text-start">
        <h1 className="text-foreground text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          The page you&apos;re looking for doesn&apos;t exist
        </h1>
        <p className="text-muted-foreground text-sm font-normal capitalize sm:text-base">
          Error 404 | Page not found
        </p>
      </div>

      <div
        className="my-4 text-8xl font-bold sm:text-9xl md:text-[14rem] md:leading-none lg:text-[18rem]"
        style={{
          color: "transparent",
          WebkitTextStroke: "2px var(--foreground)",
          textShadow: "none",
        }}>
        404
      </div>

      <div className="flex flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-center">
        <p className="text-muted-foreground max-w-md text-xs leading-relaxed sm:text-sm">
          If you think this is a mistake, please reach out to our team and we will fix it as soon as
          possible.
        </p>
        <Button asChild size="lg" className="gap-2 self-start font-medium sm:self-auto">
          <Link href="/" className="inline-flex items-center">
            <span>Go Home</span>
            <span className="bg-primary-foreground text-primary ml-1.5 flex size-5 items-center justify-center rounded-sm">
              <ArrowUpRight className="size-3.5" />
            </span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
