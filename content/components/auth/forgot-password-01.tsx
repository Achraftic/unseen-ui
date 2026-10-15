/**
 * @title "Minimalist Forgot Password"
 * @description "Clean and smooth password recovery card featuring state transitions, email validation, and countdown resend timer."
 */
"use client";

import * as React from "react";
import { Mail, ArrowLeft, Loader2, ArrowRight, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPassword01() {
  const [email, setEmail] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [resendCooldown, setResendCooldown] = React.useState(0);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setResendCooldown(60);
    }, 800);
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    setResendCooldown(60);
  };

  const handleResetForm = () => {
    setEmail("");
    setIsSubmitted(false);
    setError("");
    setResendCooldown(0);
  };

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-card p-8 text-card-foreground shadow-none sm:rounded-3xl md:p-12">
      {isSubmitted ? (
        /* Success / Verification Link Sent State */
        <div className="flex flex-col items-center text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-foreground text-background sm:size-14">
            <Mail className="size-6 sm:size-7" />
          </div>

          <div className="mt-5 space-y-1.5 sm:mt-6 sm:space-y-2">
            <h3 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl md:text-3xl">
              Check your email
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
              We sent a password reset link to{" "}
              <span className="break-all font-medium text-foreground">{email}</span>. Click the link
              to set a new password.
            </p>
          </div>

          {/* Resend Action */}
          <div className="mt-6 w-full space-y-3 sm:mt-8">
            <Button
              type="button"
              variant="outline"
              size="lg"
              disabled={resendCooldown > 0}
              onClick={handleResend}
              className="w-full text-xs sm:text-sm">
              {resendCooldown > 0 ? (
                <>
                  <RotateCw className="mr-2 size-3.5 animate-spin" />
                  Resend link in {resendCooldown}s
                </>
              ) : (
                "Didn't receive the email? Click to resend"
              )}
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={handleResetForm}
              className="h-10 w-full text-muted-foreground text-xs hover:text-foreground active:scale-[0.98]">
              <ArrowLeft className="mr-2 size-4" />
              Back to log in
            </Button>
          </div>
        </div>
      ) : (
        /* Initial Request State */
        <div>
          {/* Titles */}
          <div className="space-y-1.5 sm:space-y-2">
            <h3 className="font-medium text-foreground text-xl tracking-tight sm:text-2xl">
              Forgot password?
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
              No worries, enter your account email and we will send you secure instructions to reset
              your password.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
            <div className="space-y-1.5 sm:space-y-2">
              <Label htmlFor="forgot-email" className="text-xs sm:text-sm">
                Email address
              </Label>
              <Input
                id="forgot-email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                className="h-11 bg-muted/40 px-3.5 text-base shadow-none focus-visible:ring-1 sm:px-4 sm:text-sm"
              />
              {error && <p className="text-destructive text-xs">{error}</p>}
            </div>

            <div className="space-y-3 pt-2">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="h-11 w-full text-sm">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Reset
                    <ArrowRight className="ml-2 size-4" />
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="link"
                size="xs"
                onClick={handleResetForm}
                className="w-full">
                Back to log in
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
