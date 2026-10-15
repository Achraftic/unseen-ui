/**
 * @title "Gradient Login"
 * @description "Centered authentication card with dual ambient glow lighting and clean form fields."
 */
"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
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

export default function LoginGradient() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      `Form Data (before sending to server):\n\n${JSON.stringify({ email, password, rememberMe }, null, 2)}`,
    );
  };

  return (
    <div className="relative z-0 w-full max-w-sm overflow-hidden rounded-2xl bg-card px-6 py-12 text-card-foreground shadow-xs">
      <Logo className="mx-auto size-10 sm:size-12" />
      <div className="mt-6 mb-5 space-y-1 text-center sm:mt-8 sm:mb-6 sm:space-y-1.5">
        <h2 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl md:text-3xl">
          Welcome back!
        </h2>
        <p className="text-muted-foreground text-xs sm:text-sm">
          First time here?{" "}
          <a href="#" className="font-medium text-[#0055FF] hover:underline">
            Sign up for free
          </a>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full space-y-3.5 sm:space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="login-grad-email" className="text-xs sm:text-sm">
            Email
          </Label>
          <Input
            id="login-grad-email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 text-base sm:text-sm"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="login-grad-password" className="text-xs sm:text-sm">
            Password
          </Label>
          <Input
            id="login-grad-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-10 text-base sm:text-sm"
            required
          />
        </div>
        <div className="flex h-6 items-center gap-2">
          <Checkbox
            id="remember-me"
            checked={rememberMe}
            onCheckedChange={(checked) => setRememberMe(Boolean(checked))}
            className="size-4"
          />
          <Label
            htmlFor="remember-me"
            className="cursor-pointer text-muted-foreground text-xs sm:text-sm">
            Remember me
          </Label>
        </div>
        <div className="pt-2">
          <Button
            type="submit"
            className="inset-shadow-[#e9e8e5] inset-shadow-xs h-10 w-full rounded-lg border border-[#0055FF] bg-[#0055FF] bg-gradient-to-b from-[#0055FF] to-[#0048D9] font-medium text-white shadow-xs hover:bg-[#004BD9] active:translate-y-px">
            Sign in
          </Button>
        </div>
      </form>

      {/* Ambient gradient glow with hardcoded HEX colors */}
      <div className="pointer-events-none absolute -bottom-16 left-1/2 -z-10 h-36 w-11/12 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0055FF]/45 via-[#3171C6]/30 to-[#0055FF]/20 blur-3xl" />
    </div>
  );
}
