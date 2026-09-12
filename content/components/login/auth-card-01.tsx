/**
 * @title "Glassmorphic Auth Shell"
 * @description "Frosted glass authentication container with centered brand mark, social sign-in, and divider."
 */
"use client";

import type * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 101 109" fill="currentColor" {...props}>
    <path d="M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z" />
    <path d="M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z" />
    <polygon points="25.5 100.82 25.5 71.64 .56 86.23 25.5 100.82" />
  </svg>
);

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z" />
  </svg>
);

export default function AuthCard01() {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden p-4 sm:p-8">
      {/* Glassmorphic Shell Card */}
      <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card/75 px-5 py-8 backdrop-blur-md sm:px-8 sm:py-12">
        <div className="flex flex-col items-center gap-2 pb-6 text-center">
          <div className="inset-shadow-[#e9e8e5] inset-shadow-xs flex size-10 items-center justify-center rounded-xl border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] text-white shadow-xs">
            <Logo className="size-6 text-white" />
          </div>

          <h2 className="mt-2 font-medium text-foreground text-xl tracking-tight sm:text-2xl">
            Welcome to ShadowUI
          </h2>
          <p className="text-muted-foreground text-xs">
            Sign in to start creating and previewing blocks
          </p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="auth-shell-email" className="text-xs">
              Email Address
            </Label>
            <Input
              id="auth-shell-email"
              type="email"
              placeholder="name@example.com"
              className="h-9"
              required
            />
          </div>

          <Button className="inset-shadow-[#e9e8e5] inset-shadow-xs h-9 w-full rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] font-medium text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
            Continue with Email
          </Button>

          <div className="relative my-3 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-border border-t" />
            </div>
            <span className="relative bg-card px-2 text-[11px] text-muted-foreground uppercase tracking-wider">
              or
            </span>
          </div>

          <Button
            variant="outline"
            className="inset-shadow-white inset-shadow-xs h-9 w-full gap-2 rounded-lg border border-border/80 bg-background bg-linear-to-b from-background to-muted/25 font-medium text-foreground text-xs shadow-xs hover:border-border hover:bg-muted/70 hover:text-foreground active:translate-y-px dark:inset-shadow-white/10 dark:border-border/60 dark:bg-card/40 dark:from-card/60 dark:to-card/20 dark:hover:bg-card/80"
            type="button">
            <GoogleIcon className="size-3.5" />
            <span>Continue with Google</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
