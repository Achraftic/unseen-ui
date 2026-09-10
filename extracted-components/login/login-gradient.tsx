"use client";

import * as React from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export default function LoginGradient() {
  const [remember, setRemember] = React.useState(false);

  return (
    <div className="relative z-0 w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200/80 bg-white px-6 py-12 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      {/* Brand Icon */}
      <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-600 font-bold text-white text-xl shadow-blue-600/30 shadow-lg">
        R
      </div>

      <div className="mt-8 mb-6 space-y-2 text-center">
        <h2 className="font-semibold text-2xl text-zinc-900 dark:text-zinc-100">Welcome back!</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          First time here?{" "}
          <a href="#" className="font-medium text-blue-600 hover:underline dark:text-blue-400">
            Sign up for free
          </a>
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="w-full space-y-4">
        <div className="space-y-1">
          <Label htmlFor="gradient-email" className="text-xs">
            Email
          </Label>
          <Input
            id="gradient-email"
            type="email"
            placeholder="Your email"
            className="h-10"
            required
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="gradient-pass" className="text-xs">
            Password
          </Label>
          <Input
            id="gradient-pass"
            type="password"
            placeholder="Enter your password"
            className="h-10"
            required
          />
        </div>

        <div className="flex items-center justify-between text-xs">
          <label className="flex cursor-pointer select-none items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="size-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
            />
            Remember me
          </label>
          <a href="#" className="text-blue-600 hover:underline dark:text-blue-400">
            Forgot password?
          </a>
        </div>

        <Button className="h-10 w-full bg-blue-600 font-medium text-white shadow-blue-600/20 shadow-md hover:bg-blue-700">
          Sign in
        </Button>
      </form>

      {/* Dual Ambient Blue Glow */}
      <div className="pointer-events-none absolute top-1/2 -bottom-80 left-1/2 -z-10 w-full -translate-x-1/2 -translate-y-1/2">
        <div className="absolute bottom-0 left-1/2 h-28 w-10/12 -translate-x-1/2 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-14 w-80 -translate-x-1/2 rotate-90 rounded-full bg-sky-500/25 blur-3xl" />
      </div>
    </div>
  );
}
