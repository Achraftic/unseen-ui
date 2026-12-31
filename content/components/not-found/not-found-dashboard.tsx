/**
 * @title "Dashboard 404"
 * @description "Clean and structured 404 not found block with search icon badge, explanatory text, and return to dashboard action."
 * @new
 */
"use client";

import type * as React from "react";
import Link from "next/link";
import { MoveLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg p-4 text-center text-balance sm:p-12",
        className,
      )}
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center gap-2", className)}
      {...props}
    />
  );
}

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & { variant?: "default" | "icon" }) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(
        "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
        variant === "icon" &&
          "bg-muted text-foreground flex size-12 shrink-0 items-center justify-center rounded-xl [&_svg]:size-6",
        className,
      )}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn("text-foreground text-xl font-medium tracking-tight sm:text-2xl", className)}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-muted-foreground [&>a:hover]:text-primary text-sm/relaxed leading-relaxed [&>a]:underline [&>a]:underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance",
        className,
      )}
      {...props}
    />
  );
}

export default function NotFoundDashboard() {
  return (
    <div className="border-border bg-card text-card-foreground relative flex min-h-[min(460px,100dvh)] w-full flex-col items-center justify-center rounded-2xl border p-4 text-center shadow-xs sm:p-6">
      <Empty className="h-full">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Search className="text-foreground size-6" />
          </EmptyMedia>
          <EmptyTitle className="text-2xl sm:text-3xl">Page Not Found</EmptyTitle>
          <EmptyDescription className="max-w-xs text-sm text-pretty sm:text-base">
            The dashboard page you are looking for doesn&apos;t exist or has been moved.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" asChild className="gap-2">
            <Link href="/">
              <MoveLeft className="size-4" />
              <span>Back to Dashboard</span>
            </Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
