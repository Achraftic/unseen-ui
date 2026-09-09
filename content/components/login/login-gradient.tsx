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
    <div className="relative z-0 w-full max-w-sm overflow-hidden rounded bg-card px-6 py-14 pt-14">
      <Logo className="mx-auto size-12" />
      <div className="mt-10 mb-8 space-y-2 text-center">
        <h2 className="font-medium text-3xl text-foreground">Welcome back!</h2>
        <p className="text-foreground/40 text-sm">
          First time here?{" "}
          <a href="#" className="text-foreground hover:underline">
            Sign up for free
          </a>
        </p>
      </div>

      <div className="w-full space-y-4">
        <Input type="email" placeholder="Your email" className="w-full py-5" />
        <Input type="password" placeholder="Enter your password" className="w-full py-5" />
        <div className="flex h-6 items-center gap-2">
          <Checkbox id="remember-me" className="size-4" />
          <Label htmlFor="remember-me" className="text-foreground/60 text-sm cursor-pointer">
            Remember me
          </Label>
        </div>
        <div className="flex flex-col gap-2 pt-2">
          <Button className="w-full py-5 font-medium">Sign in</Button>
        </div>
      </div>

      <div className="absolute top-1/2 -bottom-80 left-1/2 -z-1 w-full -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 h-24 w-10/12 -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-10 w-80 -translate-x-1/2 rotate-90 rounded-full bg-primary/30 blur-3xl" />
      </div>
    </div>
  );
}
