/**
 * @title "Gradient Login"
 * @description "Centered authentication card with dual ambient glow lighting and clean form fields."
 */
"use client";

import Logo from "@/components/core/logo";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginGradient() {
  return (
    <div className="relative z-0 w-full max-w-sm overflow-hidden rounded-2xl border border-border/80 bg-card p-5 py-8 shadow-xs sm:px-6 sm:py-12">
      <Logo className="mx-auto size-12" />
      <div className="mt-8 mb-6 space-y-1.5 text-center">
        <h2 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
          Welcome back!
        </h2>
        <p className="text-muted-foreground text-xs">
          First time here?{" "}
          <a href="#" className="font-medium text-[#0055FF] hover:underline">
            Sign up for free
          </a>
        </p>
      </div>

      <div className="w-full space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="login-grad-email" className="text-xs">
            Email
          </Label>
          <Input
            id="login-grad-email"
            type="email"
            placeholder="name@example.com"
            className="h-9"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="login-grad-password" className="text-xs">
            Password
          </Label>
          <Input
            id="login-grad-password"
            type="password"
            placeholder="Enter your password"
            className="h-9"
          />
        </div>
        <div className="flex h-6 items-center gap-2">
          <Checkbox id="remember-me" className="size-4" />
          <Label htmlFor="remember-me" className="cursor-pointer text-muted-foreground text-xs">
            Remember me
          </Label>
        </div>
        <div className="pt-2">
          <Button className="inset-shadow-[#e9e8e5] inset-shadow-xs h-9 w-full rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] font-medium text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
            Sign in
          </Button>
        </div>
      </div>

      {/* Ambient gradient glow with hardcoded HEX colors */}
      <div className="pointer-events-none absolute -bottom-16 left-1/2 -z-10 h-36 w-11/12 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0055FF]/45 via-[#3171C6]/30 to-[#0055FF]/20 blur-3xl" />
    </div>
  );
}
