/**
 * @title "Split Artwork Login"
 * @description "Full authentication layout featuring an ambient aurora backdrop, vector brand badge, tactile submission button, and architectural visual split panel."
 */
"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoaderCircle, Lock, Mail } from "lucide-react";

export default function LoginSplit01() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="relative flex min-h-[580px] w-full items-center justify-center overflow-hidden rounded-3xl p-4 sm:p-6 lg:p-8">
      {/* Split Card Container */}
      <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border/70 bg-card p-2 md:flex-row">
        {/* Left Form Panel */}
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-10">
          <div className="mb-6 space-y-3">
            {/* Vector Brand Badge */}
            <div className="flex items-center gap-2.5">
              <svg
                viewBox="0 0 103.45 85.18"
                className="size-7 shrink-0 text-[#FB4623]"
                fill="currentColor"
                aria-label="Brand logo">
                <path
                  fillRule="evenodd"
                  d="M0,31.72v-13.37c10.12,0,18.27-8.15,18.27-18.35h13.37C31.64,17.56,17.49,31.72,0,31.72h0Z"
                />
                <path
                  fillRule="evenodd"
                  d="M71.74,0h13.37c0,10.2,8.22,18.35,18.35,18.35v13.37c-17.48,0-31.71-14.16-31.71-31.72Z"
                />
                <path
                  fillRule="evenodd"
                  d="M51.73,67.7c-13.99,10.68-31.4,17.16-50.38,17.48H0v-13.37c16.13,0,31.08-5.3,43.02-14.32,3.24-3.09,6.09-6.49,8.7-10.04,2.54,3.55,5.46,6.95,8.62,10.04,12.02,9.01,26.97,14.32,43.1,14.32v13.28l-1.42.08c-18.9-.32-36.31-6.81-50.3-17.48h0Z"
                />
                <path
                  fillRule="evenodd"
                  d="M61.46,40.66c-3.47-3.57-6.49-7.68-8.94-12.02-.31-.48-.56-.95-.79-1.43-.23.48-.56.95-.79,1.43C40.97,46.43,21.84,58.45,0,58.45v-13.37C24.84,45.08,45.01,24.92,45.01.01h13.37c0,10.19,3.4,19.53,9.01,27.04,8.22,11,21.35,18.03,36.07,18.03v13.37c-16.45,0-31.4-6.81-42-17.79h0Z"
                />
              </svg>
              <span className="font-medium text-[#FB4623] text-xs uppercase tracking-widest">
                Admin Portal
              </span>
            </div>

            <h1 className="font-medium text-2xl text-foreground tracking-tight sm:text-3xl">
              Welcome Back
            </h1>
            <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
              Please enter your credentials to access your administrative dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="split-email" className="font-medium text-foreground text-xs">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="split-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="h-10 rounded-xl border-border/80 bg-background pl-10 text-sm focus-visible:ring-1 focus-visible:ring-[#FB4623]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="split-password" className="font-medium text-foreground text-xs">
                  Password
                </Label>
                <Link
                  href="#"
                  className="text-muted-foreground text-xs transition-colors hover:text-[#FB4623]">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="split-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="h-10 rounded-xl border-border/80 bg-background pl-10 text-sm focus-visible:ring-1 focus-visible:ring-[#FB4623]"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={isLoading}
                className="h-10 w-full rounded-full bg-foreground px-8 font-normal text-background hover:bg-foreground/90 active:translate-y-px sm:w-max">
                {isLoading ? (
                  <>
                    <LoaderCircle className="mr-2 size-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Log In"
                )}
              </Button>
            </div>
          </form>
        </div>

        {/* Right Artwork Split Panel */}
        <div className="relative hidden min-h-[420px] flex-1 overflow-hidden rounded-2xl bg-muted md:block">
          <div
            className="absolute inset-0 bg-center bg-cover transition-transform duration-700 hover:scale-105"
            style={{
              backgroundImage: "url('/images/fractal-maze.webp')",
            }}
          />
          {/* Subtle Ambient Vignette Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Bottom Card Annotation */}
          <div className="absolute right-6 bottom-6 left-6 rounded-xl border border-white/15 bg-black/50 p-4">
            <p className="font-normal text-white/90 text-xs leading-relaxed">
              "Building fast, scalable, and user-friendly web applications with clean code and
              modern architecture."
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-medium text-[11px] text-white/70">Portfolio Systems</span>
              <span className="text-[#FB4623] text-[11px]">Production Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
