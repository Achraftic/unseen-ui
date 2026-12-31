/**
 * @title "Split View Login"
 * @description "Two-column split view login card with promotional hero photography and social login."
 */
"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 101 109" fill="currentColor" {...props}>
    <path d="M53.71.72c-1.64-.96-3.66-.96-5.3,0l-25.19,14.74,49.26,28.78v58.27l25.13-14.7c1.61-.94,2.6-2.66,2.6-4.53V27.93L53.71.72Z" />
    <path d="M23.27,30.91L0,44.28l36.57,21.36v43.25l23.22-13.35c1.19-.7,1.93-1.98,1.93-3.36v-41.08L27.2,30.91c-1.21-.71-2.72-.71-3.93,0Z" />
    <polygon points="25.5 100.82 25.5 71.64 .56 86.23 25.5 100.82" />
  </svg>
);

const IMAGE_URL =
  "https://images.unsplash.com/photo-1687618054629-db5a49e630e5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z" />
  </svg>
);

export default function LoginWithEmail() {
  const [email, setEmail] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Form Data (before sending to server):\n\n${JSON.stringify({ email }, null, 2)}`);
  };

  return (
    <div className="flex w-full items-center justify-center p-1 sm:p-4">
      <div className="bg-card text-card-foreground flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl p-3 shadow-none sm:rounded-3xl sm:p-4 md:min-h-[min(680px,100dvh)] md:flex-row">
        {/* Left column: Login form with relaxed airy spacing */}
        <div className="flex flex-col justify-between p-4 sm:p-8 md:p-14">
          <div>
            <Logo className="text-foreground size-8 sm:size-9" aria-hidden="true" />
            <div className="mt-6 mb-6 space-y-1.5 sm:mt-8 sm:mb-8 sm:space-y-2">
              <h2 className="text-foreground text-xl font-medium tracking-tight sm:text-2xl md:text-3xl">
                Welcome back
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm">
                First time here?{" "}
                <a
                  href="#"
                  className="text-foreground font-medium underline-offset-4 hover:underline">
                  Sign up for free
                </a>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-4 sm:space-y-5">
              <div className="space-y-2">
                <label htmlFor="login-email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 text-base sm:text-sm"
                  required
                />
              </div>

              <div className="space-y-3 pt-1">
                <Button type="submit" className="h-11 w-full text-sm" size="lg">
                  Sign in
                </Button>

                <div className="text-muted-foreground relative my-2 flex items-center justify-center text-xs tracking-wider uppercase">
                  <span>or continue with</span>
                </div>

                <Button variant="secondary" size="lg" className="h-11 w-full text-sm" type="button">
                  <GoogleIcon className="size-4" aria-hidden="true" />
                  <span>Sign in with Google</span>
                </Button>
              </div>
            </form>
          </div>

          <p className="text-muted-foreground pt-6 text-xs">
            By proceeding, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>

        {/* Right column: Promotional hero cover photo with seamless rounded corners */}
        <div className="bg-muted relative hidden min-h-[360px] flex-1 overflow-hidden rounded-3xl md:block">
          <Image
            src={IMAGE_URL}
            alt="Abstract architectural background"
            fill
            sizes="(max-width: 768px) 0px, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8 text-white/90">
            <p className="text-sm leading-relaxed font-medium italic">
              &ldquo;The journey of a thousand miles begins with a single step.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
