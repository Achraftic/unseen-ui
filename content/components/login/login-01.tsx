/**
 * @title "Simple Login"
 * @description "A modern, clean authentication card with email, password fields, and tactile primary button."
 */
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login01() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-8">
      <div className="space-y-1.5 pb-6 text-left">
        <h2 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
          Welcome back
        </h2>
        <p className="text-muted-foreground text-xs leading-relaxed">
          Enter your credentials to access your account
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="login-email" className="font-medium text-foreground text-xs">
            Email Address
          </Label>
          <Input
            id="login-email"
            type="email"
            placeholder="name@company.com"
            className="h-10 rounded-lg border-border/80 bg-background text-sm"
            required
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password" className="font-medium text-foreground text-xs">
              Password
            </Label>
            <Link
              href="#"
              className="text-muted-foreground text-xs transition-colors hover:text-foreground">
              Forgot password?
            </Link>
          </div>
          <Input
            id="login-password"
            type="password"
            placeholder="Enter your password"
            className="h-10 rounded-lg border-border/80 bg-background text-sm"
            required
          />
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            className="inset-shadow-[#e9e8e5] inset-shadow-xs h-10 w-full rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] font-medium text-sm text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
            Sign In
          </Button>
        </div>
      </form>

      <div className="mt-6 text-center text-muted-foreground text-xs">
        Don&apos;t have an account?{" "}
        <Link
          href="#"
          className="font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground">
          Sign up
        </Link>
      </div>
    </div>
  );
}
