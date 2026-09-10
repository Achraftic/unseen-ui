"use client";

import type * as React from "react";
import Image from "next/image";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1765873360461-bcb05dd82e7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z" />
  </svg>
);

export default function LoginWithEmail() {
  return (
    <div className="flex w-full items-center justify-center p-4">
      <div className="flex min-h-[500px] w-full max-w-[800px] flex-wrap overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl *:flex-1 dark:border-zinc-800 dark:bg-zinc-900">
        {/* Form Column */}
        <div className="z-0 flex flex-col justify-center p-8 sm:p-10">
          <div className="flex size-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-base text-white shadow-md">
            R
          </div>

          <div className="mt-6 mb-8 space-y-1.5">
            <h2 className="font-semibold text-2xl text-zinc-900 dark:text-zinc-100">
              Welcome back!
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              First time here?{" "}
              <a href="#" className="text-blue-600 hover:underline dark:text-blue-400">
                Sign up for free
              </a>
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="w-full space-y-4">
            <Input type="email" placeholder="name@example.com" className="h-10 w-full" required />
            <div className="flex flex-col gap-3">
              <Button className="h-10 w-full bg-blue-600 font-medium text-white shadow-md hover:bg-blue-700">
                Continue with Email
              </Button>

              <div className="relative my-2 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-zinc-200 border-t dark:border-zinc-700" />
                </div>
                <span className="relative bg-white px-2 text-xs text-zinc-400 uppercase tracking-wider dark:bg-zinc-900 dark:text-zinc-500">
                  or continue with
                </span>
              </div>

              <Button
                variant="outline"
                className="h-10 w-full gap-2 border-zinc-300 font-medium text-xs dark:border-zinc-700"
                type="button">
                <GoogleIcon className="size-4" />
                <span>Sign in with Google</span>
              </Button>
            </div>
          </form>
        </div>

        {/* Hero Photo Column */}
        <div className="relative hidden min-h-[300px] overflow-hidden bg-zinc-100 md:block dark:bg-zinc-800">
          <Image src={IMAGE_URL} alt="Login Showcase" fill className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-zinc-200">
            <p className="text-sm italic">"The secret of getting ahead is getting started."</p>
          </div>
        </div>
      </div>
    </div>
  );
}
